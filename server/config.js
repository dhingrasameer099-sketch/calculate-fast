'use strict';

const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

module.exports = {
  rootDir: ROOT_DIR,
  port: Number(process.env.PORT || 3000),
  host: process.env.HOST || '127.0.0.1',
  env: process.env.CF_APP_ENV || 'local',
  siteUrl: process.env.CF_SITE_URL || 'https://calculate-fast.com',
  dbPath: process.env.CF_DB_PATH || path.join(ROOT_DIR, 'server', 'data', 'cms.sqlite'),
  uploadsDir: path.join(ROOT_DIR, 'uploads', 'media'),
  sessionCookieName: 'cf_node_session',
  sessionTtlMs: 2 * 60 * 60 * 1000, // 2 hours
  maxLoginAttempts: 5,
  lockoutMs: 15 * 60 * 1000, // 15 minutes
  maxUploadBytes: 5 * 1024 * 1024, // 5 MB
  localBootstrapUser: 'admin',
  localBootstrapPass: 'admin',
};
