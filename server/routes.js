'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const config = require('./config');
const { getDb } = require('./db');
const {
  hashPassword,
  verifyPassword,
  parseCookies,
  slugify,
  detectImageType,
} = require('./security');
const { publishPostHtml } = require('./publisher');

function sendJson(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(JSON.stringify(payload));
}

function readRawBody(req, maxBytes = config.maxUploadBytes + 65536) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Request body too large.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function readJsonBody(req) {
  const buf = await readRawBody(req, 1024 * 1024);
  if (!buf.length) return {};
  try {
    return JSON.parse(buf.toString('utf8'));
  } catch {
    throw new Error('Invalid JSON request body.');
  }
}

function parseMultipart(buf, contentType) {
  const match = /boundary=([^;\s]+)/i.exec(contentType || '');
  if (!match) throw new Error('Missing multipart boundary.');
  const boundary = `--${match[1].replace(/^"|"$/g, '')}`;
  const raw = buf.toString('latin1');
  const parts = raw.split(boundary).slice(1, -1);

  const fields = {};
  let file = null;

  for (const part of parts) {
    const headerEnd = part.indexOf('\r\n\r\n');
    if (headerEnd === -1) continue;
    const headerText = part.slice(0, headerEnd);
    let bodyLatin1 = part.slice(headerEnd + 4);
    if (bodyLatin1.endsWith('\r\n')) bodyLatin1 = bodyLatin1.slice(0, -2);

    const nameMatch = /name="([^"]+)"/i.exec(headerText);
    if (!nameMatch) continue;
    const fieldName = nameMatch[1];
    const filenameMatch = /filename="([^"]*)"/i.exec(headerText);

    if (filenameMatch) {
      file = {
        fieldName,
        originalName: path.basename(filenameMatch[1] || 'upload.bin'),
        buffer: Buffer.from(bodyLatin1, 'latin1'),
      };
    } else {
      fields[fieldName] = Buffer.from(bodyLatin1, 'latin1').toString('utf8');
    }
  }
  return { fields, file };
}

function getSessionContext(req) {
  const db = getDb();
  const cookies = parseCookies(req.headers.cookie || '');
  const sid = cookies[config.sessionCookieName];
  if (!sid) return null;

  const row = db.prepare(
    `SELECT s.id AS session_id, s.csrf_token, s.expires_at,
            u.id, u.username, u.email, u.display_name, u.role, u.is_active, u.must_change_password, u.last_login_at
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = ? LIMIT 1`
  ).get(sid);

  if (!row || row.expires_at < Date.now() || row.is_active !== 1) {
    if (row) db.prepare('DELETE FROM sessions WHERE id = ?').run(sid);
    return null;
  }

  return {
    sessionId: row.session_id,
    csrfToken: row.csrf_token,
    user: {
      id: row.id,
      username: row.username,
      email: row.email,
      display_name: row.display_name,
      role: row.role,
      must_change_password: Boolean(row.must_change_password),
      last_login_at: row.last_login_at,
    },
  };
}

function logActivity(userId, action, entityType, entityId, details, req) {
  try {
    const ip = String(req.socket?.remoteAddress || '127.0.0.1').slice(0, 45);
    getDb().prepare(
      'INSERT INTO activity_logs (user_id, action, entity_type, entity_id, details, ip_address) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(userId ?? null, action, entityType ?? null, entityId != null ? String(entityId) : null, details ?? null, ip);
  } catch {
    // Non-fatal
  }
}

function requireAuth(req, res) {
  const ctx = getSessionContext(req);
  if (!ctx) {
    sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    return null;
  }
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    const hdr = String(req.headers['x-csrf-token'] || '');
    if (!hdr || hdr !== ctx.csrfToken) {
      sendJson(res, 403, { ok: false, error: 'Invalid or missing CSRF token.' });
      return null;
    }
  }
  return ctx;
}

async function handleApi(req, res, urlObj) {
  const db = getDb();
  const pathname = urlObj.pathname;
  const method = req.method;

  try {
    // --- AUTH ---
    if (pathname === '/api/auth/session' && method === 'GET') {
      const ctx = getSessionContext(req);
      return sendJson(res, 200, {
        ok: true,
        authenticated: Boolean(ctx),
        user: ctx ? ctx.user : null,
        csrf_token: ctx ? ctx.csrfToken : '',
        app_env: config.env,
      });
    }

    if (pathname === '/api/auth/login' && method === 'POST') {
      const body = await readJsonBody(req);
      const username = String(body.username || '').trim();
      const password = String(body.password || '');
      if (!username || !password) {
        return sendJson(res, 422, { ok: false, error: 'Username and password are required.' });
      }

      const ip = String(req.socket?.remoteAddress || '127.0.0.1').slice(0, 45);
      const cutoff = Date.now() - config.lockoutMs;
      const attempts = db.prepare(
        'SELECT COUNT(*) AS cnt FROM login_attempts WHERE (ip_address = ? OR username = ?) AND attempted_at >= ?'
      ).get(ip, username, cutoff).cnt;

      if (attempts >= config.maxLoginAttempts) {
        return sendJson(res, 429, { ok: false, error: 'Too many failed login attempts. Try again later.' });
      }

      const user = db.prepare(
        'SELECT * FROM users WHERE username = ? OR email = ? LIMIT 1'
      ).get(username, username);

      if (!user || user.is_active !== 1 || !verifyPassword(password, user.password_hash)) {
        db.prepare('INSERT INTO login_attempts (ip_address, username, attempted_at) VALUES (?, ?, ?)').run(ip, username, Date.now());
        logActivity(null, 'login_failed', 'auth', username, 'Invalid credentials', req);
        return sendJson(res, 401, { ok: false, error: 'Invalid username or password.' });
      }

      db.prepare('DELETE FROM login_attempts WHERE ip_address = ? OR username = ?').run(ip, user.username);
      db.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?").run(user.id);

      const sid = crypto.randomBytes(32).toString('hex');
      const csrf = crypto.randomBytes(32).toString('hex');
      const expiresAt = Date.now() + config.sessionTtlMs;
      db.prepare('INSERT INTO sessions (id, user_id, csrf_token, expires_at) VALUES (?, ?, ?, ?)').run(sid, user.id, csrf, expiresAt);

      logActivity(user.id, 'login_success', 'auth', user.id, 'Signed in', req);

      const cookie = `${config.sessionCookieName}=${encodeURIComponent(sid)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(config.sessionTtlMs / 1000)}`;
      return sendJson(res, 200, {
        ok: true,
        csrf_token: csrf,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          display_name: user.display_name,
          role: user.role,
          must_change_password: Boolean(user.must_change_password),
        },
      }, { 'Set-Cookie': cookie });
    }

    if (pathname === '/api/auth/logout' && method === 'POST') {
      const ctx = requireAuth(req, res);
      if (!ctx) return;
      db.prepare('DELETE FROM sessions WHERE id = ?').run(ctx.sessionId);
      logActivity(ctx.user.id, 'logout', 'auth', ctx.user.id, 'Signed out', req);
      return sendJson(res, 200, { ok: true }, {
        'Set-Cookie': `${config.sessionCookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
      });
    }

    if (pathname === '/api/auth/change-password' && method === 'POST') {
      const ctx = requireAuth(req, res);
      if (!ctx) return;
      const body = await readJsonBody(req);
      const curr = String(body.current_password || '');
      const next = String(body.new_password || '');
      if (next.length < 8) {
        return sendJson(res, 422, { ok: false, error: 'New password must be at least 8 characters.' });
      }
      const row = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(ctx.user.id);
      if (!row || !verifyPassword(curr, row.password_hash)) {
        return sendJson(res, 403, { ok: false, error: 'Current password is incorrect.' });
      }
      db.prepare("UPDATE users SET password_hash = ?, must_change_password = 0, updated_at = datetime('now') WHERE id = ?")
        .run(hashPassword(next), ctx.user.id);
      logActivity(ctx.user.id, 'password_changed', 'user', ctx.user.id, 'Updated password', req);
      return sendJson(res, 200, { ok: true });
    }

    // All remaining endpoints require authentication
    const ctx = requireAuth(req, res);
    if (!ctx) return;

    // --- DASHBOARD ---
    if (pathname === '/api/dashboard' && method === 'GET') {
      const counts = {
        posts_total: db.prepare('SELECT COUNT(*) AS c FROM posts').get().c,
        posts_published: db.prepare("SELECT COUNT(*) AS c FROM posts WHERE status = 'published'").get().c,
        categories_total: db.prepare('SELECT COUNT(*) AS c FROM categories').get().c,
        seo_total: db.prepare('SELECT COUNT(*) AS c FROM seo_metadata').get().c,
        media_total: db.prepare('SELECT COUNT(*) AS c FROM media').get().c,
        users_total: db.prepare('SELECT COUNT(*) AS c FROM users WHERE is_active = 1').get().c,
      };
      const recent_posts = db.prepare(
        `SELECT p.id, p.title, p.slug, p.status, p.updated_at, c.name AS category_name
         FROM posts p LEFT JOIN categories c ON c.id = p.category_id
         ORDER BY p.updated_at DESC LIMIT 5`
      ).all();
      const recent_activity = db.prepare(
        `SELECT a.action, a.details, a.created_at, u.username
         FROM activity_logs a LEFT JOIN users u ON u.id = a.user_id
         ORDER BY a.id DESC LIMIT 8`
      ).all();
      return sendJson(res, 200, { ok: true, counts, recent_posts, recent_activity });
    }

    // --- POSTS ---
    if (pathname === '/api/posts') {
      if (method === 'GET') {
        const id = Number(urlObj.searchParams.get('id') || 0);
        if (id > 0) {
          const post = db.prepare(
            'SELECT p.*, c.name AS category_name FROM posts p LEFT JOIN categories c ON c.id = p.category_id WHERE p.id = ?'
          ).get(id);
          if (!post) return sendJson(res, 404, { ok: false, error: 'Post not found.' });
          return sendJson(res, 200, { ok: true, post });
        }
        const posts = db.prepare(
          `SELECT p.id, p.title, p.slug, p.status, p.updated_at, c.name AS category_name
           FROM posts p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.updated_at DESC`
        ).all();
        return sendJson(res, 200, { ok: true, posts });
      }
      if (method === 'POST') {
        const b = await readJsonBody(req);
        const id = Number(b.id || 0);
        const title = String(b.title || '').trim();
        const content = String(b.content || '');
        if (!title || !content.trim()) {
          return sendJson(res, 422, { ok: false, error: 'Title and content are required.' });
        }
        const slug = slugify(b.slug || title);
        const status = b.status === 'published' ? 'published' : 'draft';
        const categoryId = b.category_id ? Number(b.category_id) : null;
        const excerpt = String(b.excerpt || '').trim();
        const seoTitle = String(b.seo_title || '').trim() || null;
        const seoDesc = String(b.seo_description || '').trim() || null;
        const pubAt = status === 'published' ? new Date().toISOString().slice(0, 19).replace('T', ' ') : null;

        let postId = id;
        if (id > 0) {
          db.prepare(
            `UPDATE posts SET title = ?, slug = ?, excerpt = ?, content = ?, status = ?, category_id = ?,
             seo_title = ?, seo_description = ?, published_at = COALESCE(published_at, ?), updated_at = datetime('now')
             WHERE id = ?`
          ).run(title, slug, excerpt, content, status, categoryId, seoTitle, seoDesc, pubAt, id);
          logActivity(ctx.user.id, 'post_updated', 'post', id, title, req);
        } else {
          const info = db.prepare(
            `INSERT INTO posts (title, slug, excerpt, content, status, category_id, seo_title, seo_description, author_id, published_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).run(title, slug, excerpt, content, status, categoryId, seoTitle, seoDesc, ctx.user.id, pubAt);
          postId = Number(info.lastInsertRowid);
          logActivity(ctx.user.id, 'post_created', 'post', postId, title, req);
        }

        let published_file = null;
        if (status === 'published') {
          const full = db.prepare(
            'SELECT p.*, c.name AS category_name FROM posts p LEFT JOIN categories c ON c.id = p.category_id WHERE p.id = ?'
          ).get(postId);
          if (full) published_file = publishPostHtml(full);
        }
        return sendJson(res, 200, { ok: true, id: postId, slug, published_file });
      }
      if (method === 'DELETE') {
        const id = Number(urlObj.searchParams.get('id') || 0);
        if (id <= 0) return sendJson(res, 422, { ok: false, error: 'Invalid post ID.' });
        db.prepare('DELETE FROM posts WHERE id = ?').run(id);
        logActivity(ctx.user.id, 'post_deleted', 'post', id, 'Deleted post', req);
        return sendJson(res, 200, { ok: true });
      }
    }

    // --- CATEGORIES ---
    if (pathname === '/api/categories') {
      if (method === 'GET') {
        const categories = db.prepare(
          `SELECT c.*, COUNT(p.id) AS post_count
           FROM categories c LEFT JOIN posts p ON p.category_id = c.id
           GROUP BY c.id ORDER BY c.name ASC`
        ).all();
        return sendJson(res, 200, { ok: true, categories });
      }
      if (method === 'POST') {
        const b = await readJsonBody(req);
        const name = String(b.name || '').trim();
        if (!name) return sendJson(res, 422, { ok: false, error: 'Category name is required.' });
        const slug = slugify(b.slug || name);
        const desc = String(b.description || '').trim();
        const info = db.prepare('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)').run(name, slug, desc);
        logActivity(ctx.user.id, 'category_created', 'category', info.lastInsertRowid, name, req);
        return sendJson(res, 200, { ok: true, id: Number(info.lastInsertRowid), slug });
      }
      if (method === 'DELETE') {
        const id = Number(urlObj.searchParams.get('id') || 0);
        if (id <= 0) return sendJson(res, 422, { ok: false, error: 'Invalid category ID.' });
        db.prepare('DELETE FROM categories WHERE id = ?').run(id);
        return sendJson(res, 200, { ok: true });
      }
    }

    // --- SEO METADATA ---
    if (pathname === '/api/seo') {
      if (method === 'GET') {
        const seo = db.prepare('SELECT * FROM seo_metadata ORDER BY page_path ASC').all();
        return sendJson(res, 200, { ok: true, seo });
      }
      if (method === 'POST') {
        const b = await readJsonBody(req);
        const pagePath = String(b.page_path || '').trim();
        const metaTitle = String(b.meta_title || '').trim();
        if (!pagePath || !metaTitle) {
          return sendJson(res, 422, { ok: false, error: 'Page path and meta title are required.' });
        }
        const metaDesc = String(b.meta_description || '').trim();
        const canonical = String(b.canonical_url || '').trim();
        const robots = String(b.robots || 'index, follow').trim() || 'index, follow';

        db.prepare(
          `INSERT INTO seo_metadata (page_path, meta_title, meta_description, canonical_url, robots)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(page_path) DO UPDATE SET
             meta_title = excluded.meta_title,
             meta_description = excluded.meta_description,
             canonical_url = excluded.canonical_url,
             robots = excluded.robots,
             updated_at = datetime('now')`
        ).run(pagePath, metaTitle, metaDesc, canonical, robots);
        logActivity(ctx.user.id, 'seo_saved', 'seo', pagePath, metaTitle, req);
        return sendJson(res, 200, { ok: true });
      }
      if (method === 'DELETE') {
        const id = Number(urlObj.searchParams.get('id') || 0);
        if (id <= 0) return sendJson(res, 422, { ok: false, error: 'Invalid SEO entry ID.' });
        db.prepare('DELETE FROM seo_metadata WHERE id = ?').run(id);
        return sendJson(res, 200, { ok: true });
      }
    }

    // --- MEDIA ---
    if (pathname === '/api/media') {
      if (method === 'GET') {
        const media = db.prepare('SELECT * FROM media ORDER BY id DESC').all();
        return sendJson(res, 200, { ok: true, media });
      }
      if (method === 'POST') {
        const raw = await readRawBody(req);
        const { fields, file } = parseMultipart(raw, req.headers['content-type']);
        if (!file || !file.buffer.length) {
          return sendJson(res, 422, { ok: false, error: 'No file uploaded.' });
        }
        if (file.buffer.length > config.maxUploadBytes) {
          return sendJson(res, 422, { ok: false, error: 'File exceeds 5 MB upload limit.' });
        }
        const detected = detectImageType(file.buffer);
        if (!detected) {
          return sendJson(res, 422, { ok: false, error: 'Unsupported image format. Allowed: PNG, JPG, WebP, GIF.' });
        }
        if (!fs.existsSync(config.uploadsDir)) {
          fs.mkdirSync(config.uploadsDir, { recursive: true });
        }
        const safeName = `${crypto.randomBytes(12).toString('hex')}.${detected.ext}`;
        const dest = path.join(config.uploadsDir, safeName);
        fs.writeFileSync(dest, file.buffer);

        const relPath = `uploads/media/${safeName}`;
        const altText = String(fields.alt_text || '').trim().slice(0, 255) || null;
        const info = db.prepare(
          'INSERT INTO media (original_name, file_name, file_path, mime_type, size_bytes, alt_text, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).run(file.originalName.slice(0, 255), safeName, relPath, detected.mime, file.buffer.length, altText, ctx.user.id);
        logActivity(ctx.user.id, 'media_uploaded', 'media', info.lastInsertRowid, relPath, req);
        return sendJson(res, 200, { ok: true, id: Number(info.lastInsertRowid), file_path: relPath });
      }
      if (method === 'DELETE') {
        const id = Number(urlObj.searchParams.get('id') || 0);
        if (id <= 0) return sendJson(res, 422, { ok: false, error: 'Invalid media ID.' });
        const row = db.prepare('SELECT file_name FROM media WHERE id = ?').get(id);
        if (row) {
          const target = path.join(config.uploadsDir, path.basename(row.file_name));
          if (fs.existsSync(target)) fs.unlinkSync(target);
          db.prepare('DELETE FROM media WHERE id = ?').run(id);
          logActivity(ctx.user.id, 'media_deleted', 'media', id, row.file_name, req);
        }
        return sendJson(res, 200, { ok: true });
      }
    }

    // --- SETTINGS & USERS (Admin only) ---
    if (pathname === '/api/settings') {
      if (ctx.user.role !== 'administrator') {
        return sendJson(res, 403, { ok: false, error: 'Administrator role required.' });
      }
      if (method === 'GET') {
        const rows = db.prepare('SELECT setting_key, setting_value FROM settings').all();
        const settings = {};
        for (const r of rows) settings[r.setting_key] = r.setting_value;
        return sendJson(res, 200, { ok: true, settings });
      }
      if (method === 'POST') {
        const b = await readJsonBody(req);
        const allowed = ['site_title', 'site_tagline', 'site_url', 'contact_email', 'contact_phone', 'business_address'];
        const stmt = db.prepare(
          `INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)
           ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value, updated_at = datetime('now')`
        );
        for (const key of allowed) {
          if (Object.prototype.hasOwnProperty.call(b, key)) {
            stmt.run(key, String(b[key] ?? '').trim());
          }
        }
        logActivity(ctx.user.id, 'settings_updated', 'settings', 'global', 'Updated site settings', req);
        return sendJson(res, 200, { ok: true });
      }
    }

    if (pathname === '/api/users') {
      if (ctx.user.role !== 'administrator') {
        return sendJson(res, 403, { ok: false, error: 'Administrator role required.' });
      }
      if (method === 'GET') {
        const users = db.prepare(
          'SELECT id, username, email, display_name, role, is_active, must_change_password, last_login_at, created_at FROM users ORDER BY id ASC'
        ).all();
        return sendJson(res, 200, { ok: true, users });
      }
      if (method === 'POST') {
        const b = await readJsonBody(req);
        const username = String(b.username || '').trim();
        const email = String(b.email || '').trim();
        const displayName = String(b.display_name || '').trim() || username;
        const password = String(b.password || '');
        const role = b.role === 'administrator' ? 'administrator' : 'editor';

        if (!/^[a-zA-Z0-9_.-]{3,50}$/.test(username)) {
          return sendJson(res, 422, { ok: false, error: 'Username must be 3-50 alphanumeric characters.' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return sendJson(res, 422, { ok: false, error: 'Valid email is required.' });
        }
        if (password.length < 8) {
          return sendJson(res, 422, { ok: false, error: 'Password must be at least 8 characters.' });
        }

        const info = db.prepare(
          'INSERT INTO users (username, email, display_name, password_hash, role, is_active, must_change_password) VALUES (?, ?, ?, ?, ?, 1, 0)'
        ).run(username, email, displayName, hashPassword(password), role);
        logActivity(ctx.user.id, 'user_created', 'user', info.lastInsertRowid, username, req);
        return sendJson(res, 200, { ok: true, id: Number(info.lastInsertRowid) });
      }
      if (method === 'DELETE') {
        const id = Number(urlObj.searchParams.get('id') || 0);
        if (id <= 0 || id === ctx.user.id) {
          return sendJson(res, 422, { ok: false, error: 'Cannot delete the current active administrator.' });
        }
        db.prepare('DELETE FROM users WHERE id = ?').run(id);
        logActivity(ctx.user.id, 'user_deleted', 'user', id, 'Removed user', req);
        return sendJson(res, 200, { ok: true });
      }
    }

    return sendJson(res, 404, { ok: false, error: 'API endpoint not found.' });
  } catch (err) {
    return sendJson(res, 400, { ok: false, error: err.message || 'Bad request.' });
  }
}

module.exports = { handleApi };
