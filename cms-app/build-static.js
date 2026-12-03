const fs = require('fs');
const path = require('path');

const {
  esc,
  renderHome,
  renderBlogIndex,
  renderSinglePost,
  renderPage,
  renderNotFound,
} = require('./lib/render');

const DB_PATH = path.join(__dirname, 'data', 'db.json');
const PUBLIC_DIR = path.join(__dirname, 'public');
const OUT_DIR = path.resolve(__dirname, '..', 'github-pages');

const argBase = process.argv.find((a) => a.startsWith('--base='));
const BASE_URL = (argBase ? argBase.slice(7) : 'https://scalora.agency').replace(/\/+$/, '');
const argEndpoint = process.argv.find((a) => a.startsWith('--contact-endpoint='));
const CLI_ENDPOINT = argEndpoint ? argEndpoint.slice(19).trim() : '';

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

/**
 * Rewrite root-relative HTML paths so the static site works seamlessly
 * on custom domains, user sites (user.github.io), and project subpaths (user.github.io/repo/).
 */
function relativizeHtml(html, depth, siteEmail, formEndpoint) {
  const prefix = depth === 0 ? '' : '../'.repeat(depth);
  let out = html;

  // Replace asset paths
  out = out.replace(/(href|src)="\/assets\//g, `$1="${prefix}assets/`);

  // Replace navigation hrefs
  out = out.replace(/href="\/#([a-zA-Z0-9_-]+)"/g, `href="${prefix}index.html#$1"`);
  out = out.replace(/href="\/blog\/([a-zA-Z0-9_-]+)"/g, `href="${prefix}blog/$1/index.html"`);
  out = out.replace(/href="\/page\/([a-zA-Z0-9_-]+)"/g, `href="${prefix}page/$1/index.html"`);
  out = out.replace(/href="\/blog\?category=/g, `href="${prefix}blog/index.html?category=`);
  out = out.replace(/href="\/blog"/g, `href="${prefix}blog/index.html"`);
  out = out.replace(/href="\/sitemap\.xml"/g, `href="${prefix}sitemap.xml"`);
  out = out.replace(/href="\/"/g, `href="${prefix}index.html"`);

  // Remove server-only CMS Admin links from static header/footer
  out = out.replace(/<a href="\/wp-admin">.*?<\/a>\s*/g, '');

  // Connect static contact form to external CMS/serverless endpoint if configured, else mailto fallback
  if (formEndpoint) {
    out = out.replace(
      'data-mode="json" data-endpoint="/api/contact"',
      `data-mode="json" data-endpoint="${esc(formEndpoint)}"`
    );
  } else {
    out = out.replace(
      'data-mode="json" data-endpoint="/api/contact"',
      `data-mailto="${esc(siteEmail || 'agencyscalora@gmail.com')}"`
    );
  }

  // Relative manifest icons if needed
  return out;
}

function addStaticBlogFilter(html) {
  const filterScript = `<script>
  document.addEventListener('DOMContentLoaded', () => {
    const pills = [...document.querySelectorAll('.cat-pills a')];
    const cards = [...document.querySelectorAll('.blog-grid .post-card')];
    if (!pills.length || !cards.length) return;
    const apply = (cat) => {
      pills.forEach(p => p.classList.toggle('active', (p.dataset.cat || '') === cat));
      cards.forEach(c => {
        const badge = (c.querySelector('.badge')?.textContent || '').trim().toLowerCase();
        c.style.display = (!cat || badge === cat.toLowerCase()) ? '' : 'none';
      });
    };
    pills.forEach(p => {
      const url = new URL(p.getAttribute('href'), location.href);
      const cat = url.searchParams.get('category') || '';
      p.dataset.cat = cat;
      p.addEventListener('click', (e) => {
        e.preventDefault();
        apply(cat);
      });
    });
    const initialCat = new URLSearchParams(location.search).get('category') || '';
    if (initialCat) apply(initialCat);
  });
</script>`;
  return html.replace('</body>', `${filterScript}\n</body>`);
}

function writeOut(relPath, content) {
  const full = path.join(OUT_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function build() {
  const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  const email = db.site?.contactEmail || 'agencyscalora@gmail.com';
  const formEndpoint = CLI_ENDPOINT || db.site?.staticFormEndpoint || '';

  if (fs.existsSync(OUT_DIR)) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Copy static assets + root favicon.ico + .nojekyll
  copyDir(path.join(PUBLIC_DIR, 'assets'), path.join(OUT_DIR, 'assets'));
  fs.copyFileSync(path.join(PUBLIC_DIR, 'assets/favicon/favicon.ico'), path.join(OUT_DIR, 'favicon.ico'));
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '');

  // Fix manifest paths to relative
  const manifestPath = path.join(OUT_DIR, 'assets/favicon/site.webmanifest');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  manifest.icons = manifest.icons.map((ic) => ({
    ...ic,
    src: ic.src.replace(/^\/assets\/favicon\//, './'),
  }));
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

  // 1. Homepage
  writeOut('index.html', relativizeHtml(renderHome(db, BASE_URL), 0, email, formEndpoint));

  // 2. Blog index
  let blogHtml = relativizeHtml(renderBlogIndex(db, BASE_URL), 1, email, formEndpoint);
  blogHtml = addStaticBlogFilter(blogHtml);
  writeOut('blog/index.html', blogHtml);

  // 3. Single posts
  const published = db.posts.filter((p) => p.status === 'published');
  for (const post of published) {
    writeOut(`blog/${post.slug}/index.html`, relativizeHtml(renderSinglePost(db, BASE_URL, post), 2, email, formEndpoint));
  }

  // 4. CMS Pages
  for (const page of db.pages) {
    writeOut(`page/${page.slug}/index.html`, relativizeHtml(renderPage(db, BASE_URL, page), 2, email, formEndpoint));
  }

  // 5. GitHub Pages 404.html
  writeOut('404.html', relativizeHtml(renderNotFound(db, BASE_URL), 0, email, formEndpoint));

  // 6. Sitemap & robots.txt
  const urls = [
    `${BASE_URL}/`,
    `${BASE_URL}/blog/`,
    ...published.map((p) => `${BASE_URL}/blog/${p.slug}/`),
    ...db.pages.map((p) => `${BASE_URL}/page/${p.slug}/`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>\n`;
  writeOut('sitemap.xml', xml);
  writeOut('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`);

  console.log(`Built GitHub Pages static site at: ${OUT_DIR}`);
  console.log(`Pages generated: index.html, blog/index.html, ${published.length} posts, ${db.pages.length} pages, 404.html, sitemap.xml, robots.txt`);
}

build();
