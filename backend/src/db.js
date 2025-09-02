import sqlite3 from "sqlite3";
import { open } from "sqlite";

export async function initDb() {
  const db = await open({
    filename: "./data.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS analyses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      summary TEXT NOT NULL,
      title TEXT,
      topics TEXT,
      sentiment TEXT,
      keywords TEXT
    )
  `);

  return db;
}
