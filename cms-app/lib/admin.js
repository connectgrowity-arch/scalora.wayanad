function renderAdminLogin(error = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Scalora CMS Login</title>
  <link rel="icon" type="image/svg+xml" href="/assets/favicon/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32x32.png">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap">
  <style>
    :root{--bg:#0B0A0F;--card:#13121a;--b:#5C6CFF;--ink:#F4F3F8;--mut:#a7a5b6;--line:#ffffff1a}
    *{box-sizing:border-box;margin:0}
    body{min-height:100svh;display:grid;place-items:center;padding:20px;background:radial-gradient(circle at 75% 20%,#5c6cff26,transparent 50%),var(--bg);color:var(--ink);font:400 16px/1.5 "Plus Jakarta Sans",system-ui,sans-serif}
    .box{width:min(430px,100%);background:var(--card);border:1px solid var(--line);border-radius:26px;padding:34px}
    .top{display:flex;align-items:center;gap:12px;margin-bottom:22px}
    .top img{width:38px;height:38px;border-radius:10px}
    h1{font-size:26px;font-weight:800;letter-spacing:-.03em}
    p{color:var(--mut);font-size:14px;margin-bottom:20px}
    label{display:block;font-size:13px;font-weight:700;margin:12px 0 6px;color:#d6d4e2}
    input{width:100%;padding:13px 15px;border-radius:14px;border:1px solid var(--line);background:#ffffff0d;color:#fff;font:600 15px inherit}
    button{width:100%;margin-top:18px;padding:14px;border-radius:99px;border:0;background:var(--b);color:#fff;font:700 15px inherit;cursor:pointer}
    .err{background:#ff6b7d1f;border:1px solid #ff6b7d66;color:#ff9ba8;padding:10px 14px;border-radius:12px;font-size:14px;margin-bottom:14px}
    .hint{margin-top:18px;padding:12px 14px;border-radius:12px;background:#ffffff08;border:1px solid var(--line);font-size:13px;color:var(--mut)}
    .hint code{color:#b7c0ff}
    .back{display:block;text-align:center;margin-top:16px;font-size:14px;color:var(--mut);text-decoration:none}
  </style>
</head>
<body>
  <div class="box">
    <div class="top">
      <img src="/assets/favicon/favicon-32x32.png" alt="Scalora">
      <h1>Scalora CMS</h1>
    </div>
    <p>Sign in to manage posts, services, pages, SEO metadata, and audit leads.</p>
    ${error ? `<div class="err">${error}</div>` : ''}
    <form method="POST" action="/api/login">
      <label for="u">Username</label>
      <input id="u" name="username" value="admin" required autocomplete="username">
      <label for="p">Password</label>
      <input id="p" name="password" type="password" required autocomplete="current-password" placeholder="Enter password">
      <button type="submit">Log In to CMS</button>
    </form>
    <div class="hint">Default local credentials: <code>admin</code> / <code>scalora2026</code></div>
    <a class="back" href="/">← Back to public website</a>
  </div>
</body>
</html>`;
}

function renderAdminDashboard() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Scalora WP-Style CMS Dashboard</title>
  <link rel="icon" type="image/svg+xml" href="/assets/favicon/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32x32.png">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap">
  <style>
    :root{--bg:#0B0A0F;--side:#111018;--card:#161521;--b:#5C6CFF;--ink:#F4F3F8;--mut:#a7a5b6;--line:#ffffff1a;--ok:#35d499;--err:#ff6b7d}
    *{box-sizing:border-box;margin:0}
    body{background:var(--bg);color:var(--ink);font:400 15px/1.55 "Plus Jakarta Sans",system-ui,sans-serif;display:grid;grid-template-columns:250px 1fr;min-height:100svh}
    aside{background:var(--side);border-right:1px solid var(--line);padding:22px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:20px}
    .brand{display:flex;align-items:center;gap:10px;padding:4px 10px 16px;border-bottom:1px solid var(--line)}
    .brand img{width:30px;height:30px;border-radius:8px}
    .brand strong{font-size:17px;font-weight:800;letter-spacing:-.03em}
    nav{display:grid;gap:4px;margin-top:14px}
    .nav-btn{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left;background:transparent;color:var(--mut);border:0;border-radius:12px;padding:11px 12px;font:600 14px inherit;cursor:pointer}
    .nav-btn:hover,.nav-btn.active{background:#5c6cff22;color:#fff}
    .side-links{display:grid;gap:8px;border-top:1px solid var(--line);padding-top:16px}
    .side-links a,.side-links button{display:block;width:100%;text-align:left;color:var(--mut);text-decoration:none;font:600 13px inherit;background:none;border:0;padding:7px 10px;cursor:pointer;border-radius:8px}
    .side-links a:hover,.side-links button:hover{color:#fff;background:#ffffff0d}
    main{padding:28px clamp(18px,4vw,42px);max-width:1180px;width:100%}
    .topbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:24px}
    h1{font-size:28px;font-weight:800;letter-spacing:-.03em}
    .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:26px}
    .stat{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px}
    .stat small{color:var(--mut);font-weight:700;font-size:12px;text-transform:uppercase}
    .stat b{display:block;font-size:30px;font-weight:800;margin-top:4px;color:var(--b)}
    .panel{display:none}
    .panel.active{display:block}
    .card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px;margin-bottom:18px}
    .card h2{font-size:19px;font-weight:800;margin-bottom:14px}
    .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    label{display:block;font-size:12px;font-weight:700;color:#c9c7d8;margin:10px 0 5px;text-transform:uppercase;letter-spacing:.03em}
    input,textarea,select{width:100%;background:#ffffff0a;border:1px solid var(--line);border-radius:12px;color:#fff;padding:11px 13px;font:500 14px inherit}
    textarea{resize:vertical}
    .btn{display:inline-flex;align-items:center;gap:6px;background:var(--b);color:#fff;border:0;border-radius:99px;padding:11px 20px;font:700 14px inherit;cursor:pointer}
    .btn.sec{background:#ffffff14}
    .btn.danger{background:#ff6b7d26;color:#ff8c9a;border:1px solid #ff6b7d55}
    .row-item{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}
    .row-item:last-child{border-bottom:0}
    .row-item small{color:var(--mut);display:block;font-size:13px}
    .actions{display:flex;gap:8px;flex-shrink:0}
    .toast{position:fixed;right:20px;bottom:20px;background:#1d1c2b;border:1px solid var(--b);color:#fff;padding:12px 18px;border-radius:14px;font-weight:600;display:none;z-index:99}
    .toast.show{display:block}
    .seo-meter{font-size:12px;color:var(--mut);margin-top:4px}
    @media(max-width:860px){
      body{grid-template-columns:1fr}
      aside{border-right:0;border-bottom:1px solid var(--line)}
      nav{grid-template-columns:repeat(3,1fr)}
      .stats,.grid-2{grid-template-columns:1fr 1fr}
    }
    @media(max-width:540px){
      nav,.stats,.grid-2{grid-template-columns:1fr}
      .row-item{flex-direction:column;align-items:flex-start}
    }
  </style>
</head>
<body>
  <aside>
    <div>
      <div class="brand">
        <img src="/assets/favicon/favicon-32x32.png" alt="Scalora">
        <strong>Scalora CMS</strong>
      </div>
      <nav aria-label="CMS sections">
        <button class="nav-btn active" data-tab="overview">Dashboard</button>
        <button class="nav-btn" data-tab="posts">Posts (Blog)</button>
        <button class="nav-btn" data-tab="services">Services</button>
        <button class="nav-btn" data-tab="pages">Pages</button>
        <button class="nav-btn" data-tab="seo">Site &amp; SEO</button>
        <button class="nav-btn" data-tab="leads">Audit Leads</button>
      </nav>
    </div>
    <div class="side-links">
      <a href="/" target="_blank">↗ View Live Site</a>
      <a href="/blog" target="_blank">↗ View Blog</a>
      <a href="/sitemap.xml" target="_blank">↗ XML Sitemap</a>
      <a href="/robots.txt" target="_blank">↗ robots.txt</a>
      <button id="logout-btn" type="button">Log Out</button>
    </div>
  </aside>

  <main>
    <div class="topbar">
      <h1 id="page-title">Dashboard</h1>
      <a class="btn sec" href="/" target="_blank">Preview Website</a>
    </div>

    <section id="tab-overview" class="panel active">
      <div class="stats" id="stats-grid"></div>
      <div class="card">
        <h2>WordPress-Style CMS &amp; SEO Status</h2>
        <p style="color:var(--mut);margin-bottom:14px">Your Scalora site has active Schema.org JSON-LD, Open Graph tags, mobile drawer navigation, dynamic XML sitemap, and geometric dot-sphere favicons.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <img src="/assets/favicon/favicon-32x32.png" width="32" height="32" alt="32px favicon">
          <img src="/assets/favicon/apple-touch-icon.png" width="44" height="44" alt="Apple touch icon" style="border-radius:10px">
          <span style="color:var(--ok);font-weight:700">✓ Favicons Active (SVG, ICO, PNG, Apple Touch, Manifest)</span>
        </div>
      </div>
    </section>

    <section id="tab-posts" class="panel">
      <div class="card">
        <h2 id="post-form-title">Publish / Edit Blog Post</h2>
        <form id="post-form">
          <input type="hidden" name="id">
          <div class="grid-2">
            <div><label>Title</label><input name="title" required placeholder="e.g. How Local SEO Drives Calls"></div>
            <div><label>URL Slug</label><input name="slug" placeholder="auto-generated-from-title"></div>
          </div>
          <div class="grid-2">
            <div><label>Category</label><input name="category" value="Search" required></div>
            <div><label>Status</label><select name="status"><option value="published">Published</option><option value="draft">Draft</option></select></div>
          </div>
          <label>Excerpt</label>
          <textarea name="excerpt" rows="2" required></textarea>
          <label>Article Content (HTML supported)</label>
          <textarea name="content" rows="6" required></textarea>
          <div class="grid-2">
            <div><label>SEO Title (≤60 chars)</label><input name="seoTitle" id="post-seo-title"></div>
            <div><label>Publish Date</label><input name="publishedAt" type="date"></div>
          </div>
          <label>SEO Meta Description (120–155 chars)</label>
          <textarea name="seoDescription" id="post-seo-desc" rows="2"></textarea>
          <div class="seo-meter" id="post-seo-meter">0 / 155 characters</div>
          <div style="margin-top:16px;display:flex;gap:10px">
            <button class="btn" type="submit">Save Post</button>
            <button class="btn sec" type="button" id="post-reset">New Post</button>
          </div>
        </form>
      </div>
      <div class="card">
        <h2>All Posts</h2>
        <div id="posts-list"></div>
      </div>
    </section>

    <section id="tab-services" class="panel">
      <div class="card">
        <h2>Add / Edit Service Card</h2>
        <form id="service-form">
          <input type="hidden" name="id">
          <div class="grid-2">
            <div><label>Eyebrow Label</label><input name="eyebrow" required placeholder="e.g. Build"></div>
            <div><label>Service Title</label><input name="title" required placeholder="e.g. Websites"></div>
          </div>
          <label>Description</label>
          <textarea name="description" rows="2" required></textarea>
          <div class="grid-2">
            <div><label>Platform Badges (comma-separated)</label><input name="platforms" placeholder="Facebook, Instagram, LinkedIn"></div>
            <div><label>Wide Card</label><select name="wide"><option value="false">Normal (1 col)</option><option value="true">Wide (2 cols)</option></select></div>
          </div>
          <div style="margin-top:16px;display:flex;gap:10px">
            <button class="btn" type="submit">Save Service</button>
            <button class="btn sec" type="button" id="service-reset">New Service</button>
          </div>
        </form>
      </div>
      <div class="card">
        <h2>Services Grid</h2>
        <div id="services-list"></div>
      </div>
    </section>

    <section id="tab-pages" class="panel">
      <div class="card">
        <h2>Add / Edit CMS Page</h2>
        <form id="page-form">
          <input type="hidden" name="id">
          <div class="grid-2">
            <div><label>Page Title</label><input name="title" required></div>
            <div><label>Slug (/page/slug)</label><input name="slug" required></div>
          </div>
          <label>Excerpt</label>
          <input name="excerpt">
          <label>Content (HTML supported)</label>
          <textarea name="content" rows="6" required></textarea>
          <div class="grid-2">
            <div><label>SEO Title</label><input name="seoTitle"></div>
            <div><label>SEO Description</label><input name="seoDescription"></div>
          </div>
          <div style="margin-top:16px;display:flex;gap:10px">
            <button class="btn" type="submit">Save Page</button>
            <button class="btn sec" type="button" id="page-reset">New Page</button>
          </div>
        </form>
      </div>
      <div class="card">
        <h2>CMS Pages</h2>
        <div id="pages-list"></div>
      </div>
    </section>

    <section id="tab-seo" class="panel">
      <div class="card">
        <h2>Site Content &amp; Global SEO Settings</h2>
        <form id="site-form">
          <div class="grid-2">
            <div><label>Site Name</label><input name="name" required></div>
            <div><label>Contact Email</label><input name="contactEmail" type="email" required></div>
          </div>
          <label>Homepage SEO Title</label>
          <input name="seoTitle" required>
          <label>Homepage Meta Description</label>
          <textarea name="seoDescription" rows="2" required></textarea>
          <div class="grid-2">
            <div><label>Search Engine Indexing</label><select name="robotsIndex"><option value="true">Index &amp; Follow (Recommended)</option><option value="false">Noindex</option></select></div>
            <div><label>Hero Primary CTA</label><input name="heroCtaPrimary" required></div>
          </div>
          <label>Hero Headline (H1)</label>
          <input name="heroHeadline" required>
          <label>Hero Subtitle</label>
          <textarea name="heroSubtitle" rows="2" required></textarea>
          <label>Footer Tagline</label>
          <input name="footerText" required>
          <label>Static Site Form Endpoint (for GitHub Pages → CMS / Formspree / Web3Forms)</label>
          <input name="staticFormEndpoint" placeholder="https://your-cms-host.com/api/contact (leave blank for mailto)">
          <div class="grid-2">
            <div><label>Direct CRM Webhook / Lead API URL (e.g. crm.growity.in)</label><input name="crmWebhookUrl" placeholder="https://crm.growity.in/api/leads"></div>
            <div><label>CRM API Key / Bearer Token (Optional)</label><input name="crmAuthToken" type="password" placeholder="Optional API token"></div>
          </div>
          <div style="margin-top:16px">
            <button class="btn" type="submit">Save Site &amp; SEO Settings</button>
          </div>
        </form>
      </div>
    </section>

    <section id="tab-leads" class="panel">
      <div class="card">
        <h2>Free Audit Requests Inbox</h2>
        <div id="leads-list"></div>
      </div>
    </section>
  </main>

  <div id="toast" class="toast" role="status">Saved!</div>
  <script>
    let state = { site: {}, services: [], posts: [], pages: [], leads: [] };
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => [...document.querySelectorAll(s)];

    function toast(msg) {
      const t = $('#toast');
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2600);
    }

    async function api(url, opts = {}) {
      const res = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...opts,
      });
      if (res.status === 401) { location.href = '/wp-admin'; return null; }
      return res.json();
    }

    $$('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.nav-btn').forEach((b) => b.classList.remove('active'));
        $$('.panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        $('#tab-' + btn.dataset.tab).classList.add('active');
        $('#page-title').textContent = btn.textContent;
      });
    });

    function esc(s) {
      return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
    }

    function renderAll() {
      $('#stats-grid').innerHTML = [
        ['Published Posts', state.posts.filter((p) => p.status === 'published').length],
        ['Services', state.services.length],
        ['CMS Pages', state.pages.length],
        ['Audit Leads', state.leads.length],
      ].map(([k, v]) => '<div class="stat"><small>' + esc(k) + '</small><b>' + v + '</b></div>').join('');

      $('#posts-list').innerHTML = state.posts.map((p) =>
        '<div class="row-item"><div><strong>' + esc(p.title) + '</strong><small>' + esc(p.category) + ' · /blog/' + esc(p.slug) + ' · ' + esc(p.status) + '</small></div>' +
        '<div class="actions"><a class="btn sec" href="/blog/' + esc(p.slug) + '" target="_blank">View</a>' +
        '<button class="btn sec" onclick="editPost(\\'' + esc(p.id) + '\\')">Edit</button>' +
        '<button class="btn danger" onclick="delItem(\\'posts\\',\\'' + esc(p.id) + '\\')">Delete</button></div></div>'
      ).join('') || '<p>No posts yet.</p>';

      $('#services-list').innerHTML = state.services.map((s) =>
        '<div class="row-item"><div><strong>' + esc(s.title) + '</strong><small>' + esc(s.eyebrow) + ' · ' + esc(s.description) + '</small></div>' +
        '<div class="actions"><button class="btn sec" onclick="editService(\\'' + esc(s.id) + '\\')">Edit</button>' +
        '<button class="btn danger" onclick="delItem(\\'services\\',\\'' + esc(s.id) + '\\')">Delete</button></div></div>'
      ).join('');

      $('#pages-list').innerHTML = state.pages.map((p) =>
        '<div class="row-item"><div><strong>' + esc(p.title) + '</strong><small>/page/' + esc(p.slug) + '</small></div>' +
        '<div class="actions"><a class="btn sec" href="/page/' + esc(p.slug) + '" target="_blank">View</a>' +
        '<button class="btn sec" onclick="editPage(\\'' + esc(p.id) + '\\')">Edit</button>' +
        '<button class="btn danger" onclick="delItem(\\'pages\\',\\'' + esc(p.id) + '\\')">Delete</button></div></div>'
      ).join('');

      $('#leads-list').innerHTML = state.leads.map((l) =>
        '<div class="row-item"><div><strong>' + esc(l.name) + '</strong> (' + esc(l.email) + ')<small>' + esc(l.business) + ' · ' + esc(l.createdAt) + (l.crmStatus ? ' · CRM: ' + esc(l.crmStatus) : '') + '</small><small style="color:#d6d4e2;margin-top:4px">' + esc(l.message) + '</small></div>' +
        '<div class="actions"><button class="btn danger" onclick="delItem(\\'leads\\',\\'' + esc(l.id) + '\\')">Remove</button></div></div>'
      ).join('') || '<p style="color:var(--mut)">No audit requests submitted yet.</p>';

      const sf = $('#site-form');
      for (const k of ['name','contactEmail','seoTitle','seoDescription','heroHeadline','heroSubtitle','heroCtaPrimary','footerText','staticFormEndpoint','crmWebhookUrl','crmAuthToken']) {
        if (sf[k]) sf[k].value = state.site[k] || '';
      }
      sf.robotsIndex.value = state.site.robotsIndex === false ? 'false' : 'true';
    }

    async function load() {
      const data = await api('/api/cms/state');
      if (data) { state = data; renderAll(); }
    }

    window.editPost = (id) => {
      const p = state.posts.find((x) => x.id === id);
      if (!p) return;
      const f = $('#post-form');
      for (const k of ['id','title','slug','category','status','excerpt','content','seoTitle','seoDescription','publishedAt']) {
        if (f[k]) f[k].value = p[k] || '';
      }
      updateSeoMeter();
      f.scrollIntoView({ behavior: 'smooth' });
    };

    window.editService = (id) => {
      const s = state.services.find((x) => x.id === id);
      if (!s) return;
      const f = $('#service-form');
      f.id.value = s.id;
      f.eyebrow.value = s.eyebrow;
      f.title.value = s.title;
      f.description.value = s.description;
      f.platforms.value = (s.platforms || []).join(', ');
      f.wide.value = s.wide ? 'true' : 'false';
    };

    window.editPage = (id) => {
      const p = state.pages.find((x) => x.id === id);
      if (!p) return;
      const f = $('#page-form');
      for (const k of ['id','title','slug','excerpt','content','seoTitle','seoDescription']) {
        if (f[k]) f[k].value = p[k] || '';
      }
    };

    window.delItem = async (type, id) => {
      if (!confirm('Delete this item?')) return;
      await api('/api/cms/' + type + '/' + encodeURIComponent(id), { method: 'DELETE' });
      toast('Deleted');
      load();
    };

    function updateSeoMeter() {
      const len = ($('#post-seo-desc').value || '').length;
      $('#post-seo-meter').textContent = len + ' / 155 characters' + (len > 160 ? ' (too long)' : len >= 110 ? ' (ideal)' : '');
    }
    $('#post-seo-desc').addEventListener('input', updateSeoMeter);

    $('#post-reset').onclick = () => { $('#post-form').reset(); $('#post-form').id.value = ''; updateSeoMeter(); };
    $('#service-reset').onclick = () => { $('#service-form').reset(); $('#service-form').id.value = ''; };
    $('#page-reset').onclick = () => { $('#page-form').reset(); $('#page-form').id.value = ''; };

    $('#post-form').onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      await api('/api/cms/posts', { method: 'POST', body: JSON.stringify(body) });
      e.target.reset(); e.target.id.value = '';
      toast('Post saved'); load();
    };

    $('#service-form').onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      body.platforms = body.platforms ? body.platforms.split(',').map((x) => x.trim()).filter(Boolean) : [];
      body.wide = body.wide === 'true';
      await api('/api/cms/services', { method: 'POST', body: JSON.stringify(body) });
      e.target.reset(); e.target.id.value = '';
      toast('Service saved'); load();
    };

    $('#page-form').onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      await api('/api/cms/pages', { method: 'POST', body: JSON.stringify(body) });
      e.target.reset(); e.target.id.value = '';
      toast('Page saved'); load();
    };

    $('#site-form').onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      body.robotsIndex = body.robotsIndex === 'true';
      await api('/api/cms/site', { method: 'POST', body: JSON.stringify(body) });
      toast('Site & SEO settings saved'); load();
    };

    $('#logout-btn').onclick = async () => {
      await fetch('/api/logout', { method: 'POST' });
      location.href = '/wp-admin';
    };

    load();
  </script>
</body>
</html>`;
}

module.exports = { renderAdminLogin, renderAdminDashboard };
