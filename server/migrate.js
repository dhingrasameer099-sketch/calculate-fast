'use strict';

const { getDb } = require('./db');

const db = getDb();
const users = db.prepare('SELECT id, username, role, must_change_password FROM users').all();
console.log('SQLite CMS migration complete. Users:', users.length);
for (const u of users) {
  console.log(` - ${u.username} (${u.role}, must_change_password=${u.must_change_password})`);
}
