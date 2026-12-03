function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripTags(html) {
  return String(html ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function renderHead({ title, description, canonical, ogType = 'website', robots = 'index, follow, max-image-preview:large', baseUrl, schemaGraph, siteName }) {
  const ogImage = `${baseUrl}/assets/images/og-image.png`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${esc(title)}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${esc(robots)}">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0B0A0F">
  <link rel="canonical" href="${esc(canonical)}">

  <!-- Favicons -->
  <link rel="icon" type="image/svg+xml" href="/assets/favicon/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon/favicon-16x16.png">
  <link rel="shortcut icon" href="/assets/favicon/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/favicon/apple-touch-icon.png">
  <link rel="manifest" href="/assets/favicon/site.webmanifest">

  <!-- Open Graph & Twitter -->
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:site_name" content="${esc(siteName)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap">
  <link rel="stylesheet" href="/assets/css/main.css">
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph }).replace(/</g, '\\u003c')}</script>
</head>`;
}

function renderHeader(site, currentPath = '/') {
  const nav = [
    ['Services', '/#services'],
    ['How it works', '/#how'],
    ['Your score', '/#score'],
    ['Insights', '/blog'],
    ['About', '/page/about'],
  ];
  const navLinks = nav.map(([label, href]) => {
    const cur = (href === '/blog' && currentPath.startsWith('/blog')) || currentPath === href ? ' aria-current="page"' : '';
    return `<a href="${href}"${cur}>${esc(label)}</a>`;
  }).join('');
  const mobileLinks = nav.map(([label, href]) => `<a href="${href}"><span>${esc(label)}</span><span aria-hidden="true">→</span></a>`).join('');

  return `<body>
<a class="skip-link" href="#main-content">Skip to content</a>
<header class="site-header" role="banner">
  <div class="w">
    <a class="brand-link" href="/" aria-label="${esc(site.name)} home">
      <img src="/assets/images/logo-header.jpg" alt="${esc(site.name)}" width="500" height="120">
    </a>
    <nav class="desktop-nav" aria-label="Primary navigation">
      ${navLinks}
    </nav>
    <div class="header-actions">
      <a class="b sm header-cta" href="/#contact">${esc(site.heroCtaPrimary)}</a>
      <button id="menu-open" class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="17" x2="20" y2="17"></line>
        </svg>
      </button>
    </div>
  </div>
</header>

<div id="mobile-drawer" class="mobile-drawer" aria-hidden="true" role="dialog" aria-label="Mobile navigation">
  <div class="mobile-drawer-top">
    <a class="brand-link" href="/">
      <img src="/assets/images/logo-header.jpg" alt="${esc(site.name)}" width="500" height="120">
    </a>
    <button id="menu-close" class="menu-toggle" type="button" aria-label="Close menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
        <line x1="6" y1="6" x2="18" y2="18"></line>
        <line x1="18" y1="6" x2="6" y2="18"></line>
      </svg>
    </button>
  </div>
  <nav class="mobile-drawer-nav" aria-label="Mobile menu">
    ${mobileLinks}
  </nav>
  <a class="b" href="/#contact">${esc(site.heroCtaPrimary)}</a>
</div>`;
}

function renderFooter(site) {
  return `<footer class="site-footer" role="contentinfo">
  <div class="w">
    <div class="footer-top">
      <img src="/assets/images/logo-footer.jpg" alt="${esc(site.name)}. Digital presence, scaled." width="720" height="303" loading="lazy">
      <nav class="footer-links" aria-label="Footer navigation">
        <a href="/#services">Services</a>
        <a href="/blog">Insights</a>
        <a href="/page/about">About</a>
        <a href="/page/privacy">Privacy</a>
      </nav>
    </div>
    <p class="footer-copy">${esc(site.footerText)} &copy; ${new Date().getFullYear()} ${esc(site.name)}</p>
  </div>
</footer>
<script src="/assets/js/main.js" defer></script>
</body>
</html>`;
}

function baseOrgGraph(site, baseUrl) {
  const sameAs = Object.values(site.social || {}).filter(Boolean);
  return [
    {
      '@type': 'ProfessionalService',
      '@id': `${baseUrl}/#organization`,
      name: site.name,
      url: `${baseUrl}/`,
      logo: `${baseUrl}/assets/images/logo-header.jpg`,
      image: `${baseUrl}/assets/images/og-image.png`,
      email: site.contactEmail,
      description: site.seoDescription,
      sameAs
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: `${baseUrl}/`,
      name: site.name,
      publisher: { '@id': `${baseUrl}/#organization` }
    }
  ];
}

function renderHome(db, baseUrl) {
  const { site, services, steps, posts } = db;
  const publishedPosts = posts.filter((p) => p.status === 'published').slice(0, 6);
  const robots = site.robotsIndex === false ? 'noindex, follow' : 'index, follow, max-image-preview:large';

  const head = renderHead({
    title: site.seoTitle || `${site.name}: ${site.tagline}`,
    description: site.seoDescription,
    canonical: `${baseUrl}/`,
    robots,
    baseUrl,
    siteName: site.name,
    schemaGraph: baseOrgGraph(site, baseUrl),
  });

  const tagsHtml = (site.heroTags || []).map((t) => `<span>${esc(t)}</span>`).join('');
  const servicesHtml = services.map((s) => {
    const pls = (s.platforms || []).length
      ? `<div class="pl">${s.platforms.map((p) => `<span>${esc(p)}</span>`).join('')}</div>`
      : '';
    return `<article class="cd${s.wide ? ' wide' : ''}">
      <div>
        <small>${esc(s.eyebrow)}</small>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
        ${pls}
      </div>
    </article>`;
  }).join('');

  const sizes = [8, 13, 19, 27];
  const stepsHtml = steps.slice(0, 4).map((st, i) => `<div>
    <div class="dr" aria-hidden="true">${sizes.map((z, j) => `<i class="${j <= i ? 'on' : ''}" style="width:${z}px;height:${z}px"></i>`).join('')}</div>
    <h3>${esc(st.title)}</h3>
    <p>${esc(st.description)}</p>
  </div>`).join('');

  const postsHtml = publishedPosts.map((p) => `<li tabindex="0">
    <small>${esc(p.category)}</small>
    <div>
      <h3><a href="/blog/${esc(p.slug)}">${esc(p.title)}</a></h3>
      <p>${esc(p.excerpt)}</p>
    </div>
  </li>`).join('');

  return `${head}
${renderHeader(site, '/')}
<main id="main-content">
  <section class="hero">
    <canvas id="c1" aria-hidden="true"></canvas>
    <div class="w">
      <h1>${esc(site.heroHeadline)}</h1>
      <p>${esc(site.heroSubtitle)}</p>
      <div class="a">
        <a class="b" href="#contact">${esc(site.heroCtaPrimary)}</a>
        <a class="b o" href="#services">${esc(site.heroCtaSecondary)}</a>
      </div>
      <div class="tag" aria-label="Supported platforms">${tagsHtml}</div>
    </div>
  </section>

  <section class="story" id="story" aria-label="How presence works">
    <div class="s">
      <canvas id="c2" aria-hidden="true"></canvas>
      <h2 class="on d" data-i="0">Seen.</h2>
      <h2 class="d" data-i="1">Followed.</h2>
      <h2 class="d" data-i="2">Chosen.</h2>
      <p id="sp">Your website, search and profiles work together so people can find you.</p>
    </div>
  </section>

  <section class="p" id="services">
    <div class="w">
      <h2 class="t">${esc(site.servicesHeading)}</h2>
      <div class="g">${servicesHtml}</div>
    </div>
  </section>

  <section class="p" id="how" style="padding-top:0">
    <div class="w">
      <h2 class="t">${esc(site.stepsHeading)}</h2>
      <div class="sp">${stepsHtml}</div>
    </div>
  </section>

  <section class="p" id="score" style="padding-top:0">
    <div class="w sc">
      <div>
        <h2 class="t" style="margin-bottom:22px">${esc(site.scoreHeading)}</h2>
        <p style="color:var(--mut);margin-bottom:22px">Tap what you already have. Your sphere lights up dot by dot.</p>
        <div class="opts" id="o">
          <button type="button" aria-pressed="false">Mobile-friendly website</button>
          <button type="button" aria-pressed="false">Google Business profile</button>
          <button type="button" aria-pressed="false">Weekly Instagram posts</button>
          <button type="button" aria-pressed="false">Active Facebook page</button>
          <button type="button" aria-pressed="false">LinkedIn page</button>
          <button type="button" aria-pressed="false">Video on YouTube or Reels</button>
          <button type="button" aria-pressed="false">Consistent brand look</button>
        </div>
      </div>
      <div class="pz" aria-live="polite">
        <canvas id="c3" aria-hidden="true"></canvas>
        <div class="n d" id="pn">0%</div>
        <p id="pm">Tap an option to start.</p>
        <a class="b" href="#contact">Light up the rest with Scalora</a>
      </div>
    </div>
  </section>

  <section class="p" id="new" style="padding-top:0">
    <div class="w">
      <div class="section-head-row">
        <h2 class="t">${esc(site.insightsHeading)}</h2>
        <a class="b o sm" href="/blog">All articles</a>
      </div>
      <ul class="nl">${postsHtml}</ul>
    </div>
  </section>

  <section class="p" id="contact" style="padding-top:0">
    <div class="w">
      <div class="ct">
        <div>
          <h2 class="d">${esc(site.contactHeading)}</h2>
          <p class="ct-sub">Tell us about your business and goals. We’ll review your website, search and social profiles and send back clear priorities.</p>
        </div>
        <form id="f" class="audit-form" data-mode="json" data-endpoint="/api/contact">
          <input name="name" placeholder="Your name" required aria-label="Your name">
          <input name="email" type="email" placeholder="Work email" required aria-label="Work email">
          <input name="business" placeholder="Business and city" aria-label="Business and city">
          <textarea name="message" rows="3" placeholder="What do you want to achieve?" aria-label="Message"></textarea>
          <button class="b" type="submit">Send my request</button>
          <div id="f-status" class="form-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>
</main>
${renderFooter(site)}`;
}

function renderBlogIndex(db, baseUrl, activeCat = '') {
  const { site, posts } = db;
  const published = posts.filter((p) => p.status === 'published');
  const categories = [...new Set(published.map((p) => p.category).filter(Boolean))];
  const filtered = activeCat ? published.filter((p) => p.category.toLowerCase() === activeCat.toLowerCase()) : published;

  const graph = [
    ...baseOrgGraph(site, baseUrl),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${baseUrl}/blog` }
      ]
    }
  ];

  const head = renderHead({
    title: activeCat ? `${activeCat} Insights | ${site.name}` : `Insights & Growth Playbooks | ${site.name}`,
    description: 'Practical guides on AI search, SEO, short-form video, social commerce, and mobile-first websites from Scalora.',
    canonical: activeCat ? `${baseUrl}/blog?category=${encodeURIComponent(activeCat)}` : `${baseUrl}/blog`,
    baseUrl,
    siteName: site.name,
    schemaGraph: graph,
  });

  const catLinks = [
    `<a class="${!activeCat ? 'active' : ''}" href="/blog">All</a>`,
    ...categories.map((c) => `<a class="${activeCat.toLowerCase() === c.toLowerCase() ? 'active' : ''}" href="/blog?category=${encodeURIComponent(c)}">${esc(c)}</a>`)
  ].join('');

  const cards = filtered.map((p) => `<article class="post-card">
    <div>
      <span class="badge">${esc(p.category)}</span>
      <h2><a href="/blog/${esc(p.slug)}">${esc(p.title)}</a></h2>
      <p>${esc(p.excerpt)}</p>
    </div>
    <div class="post-card-foot">
      <time datetime="${esc(p.publishedAt)}">${esc(p.publishedAt)}</time>
      <a href="/blog/${esc(p.slug)}">Read →</a>
    </div>
  </article>`).join('');

  return `${head}
${renderHeader(site, '/blog')}
<main id="main-content">
  <section class="page-hero">
    <div class="w">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a><span aria-hidden="true">/</span><span>Insights</span>
      </nav>
      <h1>Insights &amp; Growth Playbooks</h1>
      <p class="lead">Practical guides on technical SEO, short-form video, social commerce, and high-converting websites.</p>
    </div>
  </section>
  <section class="p">
    <div class="w">
      <div class="cat-pills" aria-label="Categories">${catLinks}</div>
      <div class="blog-grid">${cards || '<p>No articles found.</p>'}</div>
    </div>
  </section>
</main>
${renderFooter(site)}`;
}

function renderSinglePost(db, baseUrl, post) {
  const { site } = db;
  const words = stripTags(post.content).split(/\s+/).filter(Boolean).length;
  const readMin = Math.max(1, Math.ceil(words / 200));
  const canonical = `${baseUrl}/blog/${post.slug}`;

  const graph = [
    ...baseOrgGraph(site, baseUrl),
    {
      '@type': 'BlogPosting',
      '@id': `${canonical}#article`,
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      mainEntityOfPage: canonical,
      image: `${baseUrl}/assets/images/og-image.png`,
      author: { '@type': 'Organization', name: site.name },
      publisher: { '@id': `${baseUrl}/#organization` }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${baseUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: canonical }
      ]
    }
  ];

  const head = renderHead({
    title: post.seoTitle || `${post.title} | ${site.name}`,
    description: post.seoDescription || post.excerpt,
    canonical,
    ogType: 'article',
    baseUrl,
    siteName: site.name,
    schemaGraph: graph,
  });

  return `${head}
${renderHeader(site, '/blog')}
<main id="main-content">
  <article>
    <header class="page-hero">
      <div class="w">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/blog">Insights</a><span aria-hidden="true">/</span>
          <span>${esc(post.title)}</span>
        </nav>
        <span class="badge">${esc(post.category)}</span>
        <h1 style="margin-top:14px">${esc(post.title)}</h1>
        <div class="post-meta">
          <span>By ${esc(site.name)} Team</span>
          <time datetime="${esc(post.publishedAt)}">${esc(post.publishedAt)}</time>
          <span>${readMin} min read</span>
        </div>
      </div>
    </header>
    <div class="w">
      <div class="prose">
        ${post.content}
        <hr style="border:0;border-top:1px solid var(--line);margin:40px 0">
        <p><a class="b" href="/#contact">Get a free digital audit</a></p>
      </div>
    </div>
  </article>
</main>
${renderFooter(site)}`;
}

function renderPage(db, baseUrl, page) {
  const { site } = db;
  const canonical = `${baseUrl}/page/${page.slug}`;
  const graph = [
    ...baseOrgGraph(site, baseUrl),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: page.title, item: canonical }
      ]
    }
  ];

  const head = renderHead({
    title: page.seoTitle || `${page.title} | ${site.name}`,
    description: page.seoDescription || page.excerpt,
    canonical,
    baseUrl,
    siteName: site.name,
    schemaGraph: graph,
  });

  return `${head}
${renderHeader(site, `/page/${page.slug}`)}
<main id="main-content">
  <article>
    <header class="page-hero">
      <div class="w">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span>${esc(page.title)}</span>
        </nav>
        <h1>${esc(page.title)}</h1>
        ${page.excerpt ? `<p class="lead">${esc(page.excerpt)}</p>` : ''}
      </div>
    </header>
    <div class="w">
      <div class="prose">${page.content}</div>
    </div>
  </article>
</main>
${renderFooter(site)}`;
}

function renderNotFound(db, baseUrl) {
  const { site } = db;
  const head = renderHead({
    title: `404 Not Found | ${site.name}`,
    description: site.seoDescription,
    canonical: `${baseUrl}/404`,
    robots: 'noindex, nofollow',
    baseUrl,
    siteName: site.name,
    schemaGraph: baseOrgGraph(site, baseUrl),
  });
  return `${head}
${renderHeader(site, '/404')}
<main id="main-content">
  <section class="page-hero">
    <div class="w">
      <span class="badge">404</span>
      <h1 style="margin-top:14px">Page not found.</h1>
      <p class="lead">The page you requested does not exist or has moved.</p>
      <div style="margin-top:28px"><a class="b" href="/">Back to Scalora home</a></div>
    </div>
  </section>
</main>
${renderFooter(site)}`;
}

module.exports = {
  esc,
  renderHome,
  renderBlogIndex,
  renderSinglePost,
  renderPage,
  renderNotFound,
};
