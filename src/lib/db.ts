import fs from "node:fs/promises";
import path from "node:path";

import initSqlJs, { type Database } from "sql.js";

let cachedDb: Database | null = null;
let cachedSqlJs: Awaited<ReturnType<typeof initSqlJs>> | null = null;

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "app.sqlite");

async function getSqlJs() {
  if (cachedSqlJs) return cachedSqlJs;
  cachedSqlJs = await initSqlJs({
    locateFile: (file) => path.join(process.cwd(), "node_modules", "sql.js", "dist", file),
  });
  return cachedSqlJs;
}

async function ensureSchema(db: Database) {
  db.run(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS clients (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      address TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      unit TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS invoices (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      client_id TEXT NOT NULL,
      invoice_no TEXT NOT NULL,
      issue_date TEXT NOT NULL,
      due_date TEXT,
      notes TEXT,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS invoice_items (
      id TEXT PRIMARY KEY,
      invoice_id TEXT NOT NULL,
      description TEXT NOT NULL,
      qty REAL NOT NULL,
      unit_price REAL NOT NULL,
      FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
    );
  `);
}

async function loadDbFromDisk(): Promise<Uint8Array | null> {
  try {
    const buf = await fs.readFile(dbPath);
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

export async function getDb(): Promise<Database> {
  if (cachedDb) return cachedDb;

  await fs.mkdir(dataDir, { recursive: true });

  const SQL = await getSqlJs();
  const fileBytes = await loadDbFromDisk();

  cachedDb = fileBytes ? new SQL.Database(fileBytes) : new SQL.Database();
  await ensureSchema(cachedDb);
  await saveDb();
  return cachedDb;
}

export async function saveDb() {
  if (!cachedDb) return;
  await fs.mkdir(dataDir, { recursive: true });
  const data = cachedDb.export();
  await fs.writeFile(dbPath, Buffer.from(data));
}

export function all<T extends Record<string, unknown>>(
  db: Database,
  sql: string,
  params: Array<string | number | null> = []
): T[] {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows: T[] = [];
  while (stmt.step()) rows.push(stmt.getAsObject() as T);
  stmt.free();
  return rows;
}

export function one<T extends Record<string, unknown>>(
  db: Database,
  sql: string,
  params: Array<string | number | null> = []
): T | null {
  const rows = all<T>(db, sql, params);
  return rows[0] ?? null;
}

