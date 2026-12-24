'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const config = require('./config');
const { getDb } = require('./db');
const { handleApi } = require('./routes');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

function serveStatic(req, res, urlObj) {
  const CLEAN_ALIASES = {
    '/about-us': '/about.html',
    '/contact-us': '/contact.html',
    '/privacy-policy': '/privacy.html',
    '/terms-and-conditions': '/terms.html',
    '/legal-disclaimer': '/disclaimer.html',
    '/calculator-blog': '/blog.html',
    '/calculator-categories': '/categories.html',
    '/currency-converter': '/currency.html',
  };
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === '/') reqPath = '/index.html';
  else if (CLEAN_ALIASES[reqPath]) reqPath = CLEAN_ALIASES[reqPath];
  else if (/^\/(age|bmi|calorie|discount|fractions|lease|loan|mortgage|pension|percentage|salary|scientific|sip|standard|tip)-calculator$/.test(reqPath)) {
    reqPath = `/${reqPath.slice(1).replace(/-calculator$/, '')}.html`;
  }
  if (reqPath === '/admin' || reqPath === '/admin/') reqPath = '/admin/index.html';
  if (reqPath === '/admin/login') reqPath = '/admin/login.html';

  const normalized = path.posix.normalize(reqPath);
  if (
    normalized.includes('..') ||
    normalized.startsWith('/server') ||
    normalized === '/package.json' ||
    normalized.startsWith('/.git')
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }

  let filePath = path.join(config.rootDir, normalized.replace(/^\//, ''));
  if (filePath.startsWith(config.rootDir) && !path.extname(filePath) && !fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`;
  }
  if (!filePath.startsWith(config.rootDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not Found');
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': mime,
    'X-Content-Type-Options': 'nosniff',
  });
  fs.createReadStream(filePath).pipe(res);
}

// Initialize SQLite database & defaults on boot
getDb();

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
  if (urlObj.pathname.startsWith('/api/')) {
    return handleApi(req, res, urlObj);
  }
  return serveStatic(req, res, urlObj);
});

server.listen(config.port, config.host, () => {
  console.log(`Calculate Fast CMS listening at http://${config.host}:${config.port}`);
  console.log(`Admin Login: http://${config.host}:${config.port}/admin/login.html`);
});
