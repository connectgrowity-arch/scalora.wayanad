const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const {
  esc,
  renderHome,
  renderBlogIndex,
  renderSinglePost,
  renderPage,
  renderNotFound,
} = require('./lib/render');
const { renderAdminLogin, renderAdminDashboard } = require('./lib/admin');

const PORT = Number(process.env.PORT || 3080);
const DB_PATH = path.join(__dirname, 'data', 'db.json');
const PUBLIC_DIR = path.join(__dirname, 'public');
const CMS_USER = process.env.CMS_USER || 'admin';
const CMS_PASS = process.env.CMS_PASS || 'scalora2026';
const SESSION_SECRET = process.env.CMS_SECRET || crypto.randomBytes(32).toString('hex');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function readDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || ('item-' + Date.now());
}

function parseCookies(req) {
  const out = {};
  const raw = req.headers.cookie || '';
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function signToken(username) {
  const exp = Date.now() + 1000 * 60 * 60 * 12;
  const payload = `${username}.${exp}`;
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [user, expStr, sig] = parts;
  if (Number(expStr) < Date.now()) return false;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(`${user}.${expStr}`).digest('hex');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function isAuthed(req) {
  const cookies = parseCookies(req);
  return verifyToken(cookies.scalora_cms);
}

function readBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function send(res, status, body, type = 'text/html; charset=utf-8', extraHeaders = {}) {
  res.writeHead(status, { 'Content-Type': type, ...extraHeaders });
  res.end(body);
}

function sendJson(res, status, data, extraHeaders = {}) {
  send(res, status, JSON.stringify(data), 'application/json; charset=utf-8', extraHeaders);
}

function getBaseUrl(req) {
  const proto = req.headers['x-forwarded-proto'] || 'http';
  const host = req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(url.pathname);
    const baseUrl = getBaseUrl(req);

    // Direct favicon.ico
    if (pathname === '/favicon.ico') {
      const ico = fs.readFileSync(path.join(PUBLIC_DIR, 'assets/favicon/favicon.ico'));
      return send(res, 200, ico, 'image/x-icon', { 'Cache-Control': 'public, max-age=86400' });
    }

    // Static assets
    if (pathname.startsWith('/assets/')) {
      const safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
      const fullPath = path.join(PUBLIC_DIR, safeRel);
      if (!fullPath.startsWith(PUBLIC_DIR) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        return send(res, 404, 'Not found', 'text/plain');
      }
      const ext = path.extname(fullPath).toLowerCase();
      return send(res, 200, fs.readFileSync(fullPath), MIME[ext] || 'application/octet-stream', {
        'Cache-Control': 'public, max-age=86400',
      });
    }

    // Dynamic XML Sitemap
    if (pathname === '/sitemap.xml') {
      const db = readDB();
      const urls = [
        `${baseUrl}/`,
        `${baseUrl}/blog`,
        ...db.posts.filter((p) => p.status === 'published').map((p) => `${baseUrl}/blog/${p.slug}`),
        ...db.pages.map((p) => `${baseUrl}/page/${p.slug}`),
      ];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>`;
      return send(res, 200, xml, 'application/xml; charset=utf-8');
    }

    // Dynamic robots.txt
    if (pathname === '/robots.txt') {
      const txt = `User-agent: *\nAllow: /\nDisallow: /wp-admin\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
      return send(res, 200, txt, 'text/plain; charset=utf-8');
    }

    // Public Contact Form Endpoint (CORS-enabled for static GitHub Pages -> CMS sync)
    if (pathname === '/api/contact') {
      const cors = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      };
      if (req.method === 'OPTIONS') {
        res.writeHead(204, cors);
        return res.end();
      }
      if (req.method === 'POST') {
        const raw = await readBody(req);
        const data = JSON.parse(raw || '{}');
        const name = String(data.name || '').trim();
        const email = String(data.email || '').trim();
        const business = String(data.business || '').trim();
        const message = String(data.message || '').trim();
        if (!name || !email) {
          return sendJson(res, 400, { success: false, error: 'Name and email are required.' }, cors);
        }
        const db = readDB();
        const lead = {
          id: 'lead-' + Date.now(),
          name,
          email,
          business,
          message,
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          crmStatus: 'local-only',
        };

        const crmUrl = (process.env.CRM_WEBHOOK_URL || db.site?.crmWebhookUrl || '').trim();
        const crmToken = (process.env.CRM_AUTH_TOKEN || db.site?.crmAuthToken || '').trim();
        if (crmUrl) {
          try {
            const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
            if (crmToken) {
              headers.Authorization = crmToken.startsWith('Bearer ') ? crmToken : `Bearer ${crmToken}`;
              headers['x-api-key'] = crmToken;
            }
            const crmRes = await fetch(crmUrl, {
              method: 'POST',
              headers,
              body: JSON.stringify({
                name,
                email,
                business,
                company: business,
                message,
                notes: message,
                source: 'scalora.agency',
                createdAt: lead.createdAt,
              }),
            });
            lead.crmStatus = crmRes.ok ? `synced (${crmRes.status})` : `error (${crmRes.status})`;
          } catch (err) {
            lead.crmStatus = 'failed: ' + err.message;
          }
        }

        db.leads.unshift(lead);
        writeDB(db);
        return sendJson(res, 200, {
          success: true,
          crmStatus: lead.crmStatus,
          message: 'Audit request received! Saved to Scalora CMS Leads Inbox.',
        }, cors);
      }
    }

    // CMS Auth Routes
    if (pathname === '/api/login' && req.method === 'POST') {
      const raw = await readBody(req);
      const params = new URLSearchParams(raw);
      const user = params.get('username') || '';
      const pass = params.get('password') || '';
      if (user === CMS_USER && pass === CMS_PASS) {
        const token = signToken(user);
        res.writeHead(302, {
          Location: '/wp-admin',
          'Set-Cookie': `scalora_cms=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax`,
        });
        return res.end();
      }
      return send(res, 401, renderAdminLogin('Invalid username or password.'));
    }

    if (pathname === '/api/logout' && req.method === 'POST') {
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Set-Cookie': 'scalora_cms=; HttpOnly; Path=/; Max-Age=0',
      });
      return res.end(JSON.stringify({ ok: true }));
    }

    // Admin UI (/wp-admin or /admin)
    if (pathname === '/wp-admin' || pathname === '/admin') {
      if (!isAuthed(req)) {
        return send(res, 200, renderAdminLogin());
      }
      return send(res, 200, renderAdminDashboard());
    }

    // Authenticated CMS API
    if (pathname.startsWith('/api/cms/')) {
      if (!isAuthed(req)) {
        return sendJson(res, 401, { error: 'Unauthorized' });
      }
      const db = readDB();
      if (pathname === '/api/cms/state' && req.method === 'GET') {
        return sendJson(res, 200, db);
      }
      if (pathname === '/api/cms/site' && req.method === 'POST') {
        const body = JSON.parse(await readBody(req));
        db.site = { ...db.site, ...body };
        writeDB(db);
        return sendJson(res, 200, { ok: true });
      }
      if (pathname === '/api/cms/posts' && req.method === 'POST') {
        const body = JSON.parse(await readBody(req));
        const id = body.id || ('post-' + Date.now());
        const item = {
          id,
          slug: slugify(body.slug || body.title),
          category: body.category || 'Insight',
          title: body.title || 'Untitled',
          excerpt: body.excerpt || '',
          content: body.content || '',
          seoTitle: body.seoTitle || '',
          seoDescription: body.seoDescription || '',
          publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
          status: body.status === 'draft' ? 'draft' : 'published',
        };
        const idx = db.posts.findIndex((x) => x.id === id);
        if (idx >= 0) db.posts[idx] = item;
        else db.posts.unshift(item);
        writeDB(db);
        return sendJson(res, 200, item);
      }
      if (pathname === '/api/cms/services' && req.method === 'POST') {
        const body = JSON.parse(await readBody(req));
        const id = body.id || ('svc-' + Date.now());
        const item = {
          id,
          eyebrow: body.eyebrow || 'Service',
          title: body.title || 'Untitled Service',
          description: body.description || '',
          platforms: Array.isArray(body.platforms) ? body.platforms : [],
          wide: Boolean(body.wide),
        };
        const idx = db.services.findIndex((x) => x.id === id);
        if (idx >= 0) db.services[idx] = item;
        else db.services.push(item);
        writeDB(db);
        return sendJson(res, 200, item);
      }
      if (pathname === '/api/cms/pages' && req.method === 'POST') {
        const body = JSON.parse(await readBody(req));
        const id = body.id || ('page-' + Date.now());
        const item = {
          id,
          slug: slugify(body.slug || body.title),
          title: body.title || 'Untitled Page',
          excerpt: body.excerpt || '',
          content: body.content || '',
          seoTitle: body.seoTitle || '',
          seoDescription: body.seoDescription || '',
          status: 'published',
        };
        const idx = db.pages.findIndex((x) => x.id === id);
        if (idx >= 0) db.pages[idx] = item;
        else db.pages.push(item);
        writeDB(db);
        return sendJson(res, 200, item);
      }
      const delMatch = pathname.match(/^\/api\/cms\/(posts|services|pages|leads)\/([^/]+)$/);
      if (delMatch && req.method === 'DELETE') {
        const [, col, id] = delMatch;
        db[col] = db[col].filter((x) => x.id !== id);
        writeDB(db);
        return sendJson(res, 200, { ok: true });
      }
      return sendJson(res, 404, { error: 'Unknown CMS endpoint' });
    }

    // Public SSR Pages
    const db = readDB();
    if (pathname === '/') {
      return send(res, 200, renderHome(db, baseUrl));
    }
    if (pathname === '/blog') {
      const cat = url.searchParams.get('category') || '';
      return send(res, 200, renderBlogIndex(db, baseUrl, cat));
    }
    if (pathname.startsWith('/blog/')) {
      const slug = pathname.slice('/blog/'.length).replace(/\/+$/, '');
      const post = db.posts.find((p) => p.slug === slug && p.status === 'published');
      if (!post) return send(res, 404, renderNotFound(db, baseUrl));
      return send(res, 200, renderSinglePost(db, baseUrl, post));
    }
    if (pathname.startsWith('/page/')) {
      const slug = pathname.slice('/page/'.length).replace(/\/+$/, '');
      const page = db.pages.find((p) => p.slug === slug);
      if (!page) return send(res, 404, renderNotFound(db, baseUrl));
      return send(res, 200, renderPage(db, baseUrl, page));
    }

    return send(res, 404, renderNotFound(db, baseUrl));
  } catch (err) {
    console.error('Server error:', err);
    return send(res, 500, 'Internal Server Error', 'text/plain');
  }
});

server.listen(PORT, () => {
  console.log(`Scalora CMS running at http://localhost:${PORT}`);
  console.log(`Admin dashboard at  http://localhost:${PORT}/wp-admin`);
});
