# Scalora — WordPress Theme + WordPress-Style Node.js CMS

This workspace upgrades the single-file Scalora landing page into both an installable **WordPress Theme** and a runnable **WordPress-style Node.js CMS**.

## What Was Added
- **Geometric Dot-Sphere Favicons**: `favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `site.webmanifest`, and `og-image.png` (`1200x630`).
- **SEO Friendly Architecture**:
  - Canonical URLs, `robots` meta tags, Open Graph (`og:*`), and Twitter Summary Large Image cards.
  - Schema.org JSON-LD graph (`ProfessionalService`, `WebSite`, `BlogPosting`, `BreadcrumbList`).
  - Dynamic `/sitemap.xml` and `/robots.txt`.
  - Per-post and per-page SEO Title & Meta Description fields.
- **Mobile Friendly Upgrades**:
  - Accessible full-screen mobile hamburger drawer (`#mobile-drawer`) with keyboard `Escape` support.
  - Zero horizontal overflow (`overflow-x: clip`), `44px+` touch targets, responsive hero dot-sphere canvas, and single/two-column breakpoints.

---

## Option 1: Install the WordPress Theme (`.zip`)
1. Open your WordPress Admin Dashboard (`/wp-admin`).
2. Go to **Appearance → Themes → Add New → Upload Theme**.
3. Upload `scalora-wp-theme.zip` and click **Activate**.
4. Manage content in WordPress:
   - **Services** custom post type (`Services` in sidebar)
   - **Posts** (Blog / Insights) & **Pages** with built-in **Scalora SEO Settings** meta box
   - **Audit Leads** inbox (`Audit Leads` in sidebar) populated by the homepage form
   - **Appearance → Customize → Scalora CMS & Content** for Hero, Headings, Contact Email, Social URLs, and Global SEO.

---

## Option 2: Run the Local Node.js CMS Preview Immediately
No external dependencies (`npm install` not required):

```bash
node cms-app/server.js
```

- **Website**: `http://localhost:3080`
- **Blog / Insights**: `http://localhost:3080/blog`
- **CMS Admin Dashboard**: `http://localhost:3080/wp-admin`
  - Default login: `admin` / `scalora2026`
- **XML Sitemap**: `http://localhost:3080/sitemap.xml`
- **Robots.txt**: `http://localhost:3080/robots.txt`
