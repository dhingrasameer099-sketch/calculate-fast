'use strict';

const fs = require('fs');
const path = require('path');
const config = require('./config');
const { escapeHtml, sanitizeArticleHtml } = require('./security');

function publishPostHtml(post) {
  const safeSlug = String(post.slug || '').replace(/[^a-z0-9-]/g, '');
  if (!safeSlug) return null;

  const blogDir = path.join(config.rootDir, 'blog');
  if (!fs.existsSync(blogDir)) {
    fs.mkdirSync(blogDir, { recursive: true });
  }

  const title = escapeHtml(post.title);
  const seoTitle = escapeHtml(post.seo_title || `${post.title} — Calculate Fast`);
  const seoDesc = escapeHtml(post.seo_description || post.excerpt || '');
  const category = escapeHtml(post.category_name || 'Guides');
  const publishedAt = escapeHtml(post.published_at || new Date().toISOString().slice(0, 10));
  const canonical = `${config.siteUrl.replace(/\/$/, '')}/blog/${safeSlug}.html`;
  const bodyHtml = sanitizeArticleHtml(post.content || '');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${seoTitle}</title>
  <meta name="description" content="${seoDesc}">
  <link rel="canonical" href="${canonical}">
  <link rel="stylesheet" href="../css/main.css">
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="../index.html" class="brand-logo">Calculate Fast</a>
      <nav class="main-nav">
        <a href="../index.html">Home</a>
        <a href="../blog.html">Blog</a>
        <a href="../about.html">About</a>
        <a href="../contact.html">Contact</a>
      </nav>
    </div>
  </header>
  <main class="container" style="max-width:860px;padding:2.5rem 1rem;">
    <p style="font-size:0.9rem;color:#64748b;margin-bottom:0.5rem;">${category} &middot; ${publishedAt}</p>
    <h1 style="margin-bottom:1.25rem;">${title}</h1>
    <article style="line-height:1.75;">
      ${bodyHtml}
    </article>
  </main>
  <footer class="site-footer">
    <div class="container">
      <p>&copy; Calculate Fast. <a href="../privacy.html">Privacy</a> &middot; <a href="../terms.html">Terms</a></p>
    </div>
  </footer>
</body>
</html>`;

  const relPath = `blog/${safeSlug}.html`;
  fs.writeFileSync(path.join(config.rootDir, relPath), html, 'utf8');
  return relPath;
}

module.exports = { publishPostHtml };
