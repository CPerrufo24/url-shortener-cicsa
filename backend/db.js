// backend/db.js
import Database from 'better-sqlite3';

const db = new Database('data.db'); // Persistente en disco


db.exec(`
  CREATE TABLE IF NOT EXISTS urls (
    id TEXT PRIMARY KEY,
    original_url TEXT NOT NULL
  )
`);

export default db;
