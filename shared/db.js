// shared sqlite database (node:sqlite, requires node 22.5+)
const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// 5 s busy timeout so concurrent service writes don't fail
const db = new DatabaseSync(path.join(DATA_DIR, 'deepdive.sqlite'), { timeout: 5000 });

// node:sqlite doesn't have db.transaction(), so we add one
db.transaction = (fn) => (...args) => {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = fn(...args);
    db.exec('COMMIT');
    return result;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
};

// retry on SQLITE_BUSY so two services starting at once don't crash
function withRetry(step) {
  for (let attempt = 0; ; attempt++) {
    try {
      return step();
    } catch (err) {
      const busy = err.code === 'SQLITE_BUSY' || err.errcode === 5 || /database is locked/i.test(err.message);
      if (!busy || attempt >= 50) throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }
  }
}

withRetry(() => db.exec('PRAGMA journal_mode = WAL'));

withRetry(() => db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password_hash TEXT,
    is_guest INTEGER NOT NULL DEFAULT 0,
    treasure INTEGER NOT NULL DEFAULT 50,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS owned_powerups (
    user_id TEXT NOT NULL,
    powerup_id TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, powerup_id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS dive_logs (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    depth INTEGER NOT NULL,
    score INTEGER NOT NULL,
    chests INTEGER NOT NULL,
    duration_seconds INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS leaderboard (
    user_id TEXT PRIMARY KEY,
    username TEXT NOT NULL,
    best_score INTEGER NOT NULL,
    best_depth INTEGER NOT NULL,
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`));

// add columns that older databases might not have yet
function ensureColumn(table, column, definition) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name);
  if (columns.includes(column)) return;
  try {
    withRetry(() => db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`));
  } catch (err) {
    // race: the other service added it already
    if (!/duplicate column/i.test(err.message)) throw err;
  }
}
ensureColumn('dive_logs', 'coins', 'INTEGER NOT NULL DEFAULT 0');
ensureColumn('dive_logs', 'zone', "TEXT NOT NULL DEFAULT 'sunlight'");
ensureColumn('dive_logs', 'site', 'TEXT');

module.exports = db;
