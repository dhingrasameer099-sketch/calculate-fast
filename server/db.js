'use strict';

const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const config = require('./config');
const { hashPassword } = require('./security');

let dbInstance = null;

function getDb() {
  if (dbInstance) return dbInstance;

  const dataDir = path.dirname(config.dbPath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const db = new DatabaseSync(config.dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  initSchema(db);
  dbInstance = db;
  return db;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      display_name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('administrator', 'editor')) DEFAULT 'editor',
      is_active INTEGER NOT NULL DEFAULT 1,
      must_change_password INTEGER NOT NULL DEFAULT 0,
      last_login_at TEXT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      csrf_token TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS login_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ip_address TEXT NOT NULL,
      username TEXT NOT NULL,
      attempted_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      excerpt TEXT NULL,
      content TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('draft', 'published')) DEFAULT 'draft',
      category_id INTEGER NULL,
      featured_image TEXT NULL,
      seo_title TEXT NULL,
      seo_description TEXT NULL,
      author_id INTEGER NULL,
      published_at TEXT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
      FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS seo_metadata (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_path TEXT NOT NULL UNIQUE,
      meta_title TEXT NOT NULL,
      meta_description TEXT NULL,
      canonical_url TEXT NULL,
      robots TEXT NOT NULL DEFAULT 'index, follow',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      original_name TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      alt_text TEXT NULL,
      uploaded_by INTEGER NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      setting_key TEXT PRIMARY KEY,
      setting_value TEXT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NULL,
      action TEXT NOT NULL,
      entity_type TEXT NULL,
      entity_id TEXT NULL,
      details TEXT NULL,
      ip_address TEXT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );
  `);

  seedDefaults(db);
}

function seedDefaults(db) {
  const catCount = db.prepare('SELECT COUNT(*) AS cnt FROM categories').get().cnt;
  if (catCount === 0) {
    const insCat = db.prepare('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)');
    insCat.run('Financial Planning', 'financial-planning', 'Guides for SIP, EMI, loans, pension, and tax planning.');
    insCat.run('Taxation & Compliance', 'taxation-compliance', 'Indian income tax slabs, deductions, and regime comparisons.');
    insCat.run('Health & Fitness', 'health-fitness', 'Calorie, BMR, TDEE, and wellness calculation guides.');
    insCat.run('Math & Conversions', 'math-conversions', 'Percentages, fractions, and unit conversion tips.');
  }

  const seoCount = db.prepare('SELECT COUNT(*) AS cnt FROM seo_metadata').get().cnt;
  if (seoCount === 0) {
    const insSeo = db.prepare(
      'INSERT INTO seo_metadata (page_path, meta_title, meta_description, canonical_url, robots) VALUES (?, ?, ?, ?, ?)'
    );
    const defaults = [
      ['/index.html', 'Calculate Fast — Free Online Calculators & Unit Converters', 'Fast, accurate online calculators for finance, math, health, and everyday conversions.', 'https://calculate-fast.com/', 'index, follow'],
      ['/sip.html', 'SIP Calculator — Calculate Fast', 'Calculate mutual fund SIP returns, wealth gain, and maturity value.', 'https://calculate-fast.com/sip.html', 'index, follow'],
      ['/income-tax.html', 'Income Tax Calculator — Calculate Fast', 'Compare Old and New Income Tax Regimes for FY 2024-25 and FY 2025-26.', 'https://calculate-fast.com/income-tax.html', 'index, follow'],
      ['/mortgage.html', 'Mortgage Calculator — Calculate Fast', 'Estimate monthly mortgage payments, interest, and amortization.', 'https://calculate-fast.com/mortgage.html', 'index, follow'],
      ['/blog.html', 'Blog & Calculator Guides — Calculate Fast', 'Educational guides on financial planning, math, health, and conversions.', 'https://calculate-fast.com/blog.html', 'index, follow'],
    ];
    for (const row of defaults) insSeo.run(...row);
  }

  const insSet = db.prepare('INSERT OR IGNORE INTO settings (setting_key, setting_value) VALUES (?, ?)');
  const defaultSettings = [
    ['site_title', 'Calculate Fast'],
    ['site_tagline', 'Fast, Accurate Online Calculators & Converters'],
    ['site_url', config.siteUrl],
    ['contact_email', 'support@calculate-fast.com'],
    ['contact_phone', '+918284038539'],
    ['business_address', 'Chandigarh, India'],
  ];
  for (const [k, v] of defaultSettings) insSet.run(k, v);

  const userCount = db.prepare('SELECT COUNT(*) AS cnt FROM users').get().cnt;
  if (userCount === 0) {
    let username = null;
    let rawPass = null;
    const envPass = process.env.CF_ADMIN_BOOTSTRAP_PASSWORD;

    if (config.env === 'local') {
      username = config.localBootstrapUser;
      rawPass = config.localBootstrapPass;
    } else if (envPass && envPass.length >= 12) {
      username = process.env.CF_ADMIN_BOOTSTRAP_USERNAME || 'admin';
      rawPass = envPass;
    }

    if (username && rawPass) {
      const hash = hashPassword(rawPass);
      db.prepare(
        `INSERT INTO users (username, email, display_name, password_hash, role, is_active, must_change_password)
         VALUES (?, ?, ?, ?, 'administrator', 1, 1)`
      ).run(username, 'support@calculate-fast.com', 'Administrator', hash);
    }
  }
}

module.exports = { getDb };
