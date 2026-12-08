import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";

function getDataDir() {
  if (process.env.INDOSPARK_DATA_DIR) {
    return path.resolve(process.env.INDOSPARK_DATA_DIR);
  }
  const cwd = process.cwd();
  if (path.basename(cwd).toLowerCase() === "admin") {
    return path.resolve(cwd, "..", "data");
  }
  return path.resolve(cwd, "data");
}

function ensureDataDir() {
  const dir = getDataDir();
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

const EMPTY = {
  users: [],
  orders: [],
  customers: [],
  chats: [],
  categories: [],
  products: [],
  news: [],
  visits: [],
};

let writeChain = Promise.resolve();

function dbPath() {
  return path.join(getDataDir(), "store.json");
}

function readDbSync() {
  ensureDataDir();
  const file = dbPath();
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify(EMPTY, null, 2), "utf8");
    return structuredClone(EMPTY);
  }
  try {
    const raw = fs.readFileSync(file, "utf8");
    const parsed = JSON.parse(raw || "{}");
    return {
      ...structuredClone(EMPTY),
      ...parsed,
      users: parsed.users || [],
      orders: parsed.orders || [],
      customers: parsed.customers || [],
      chats: parsed.chats || [],
    };
  } catch {
    return structuredClone(EMPTY);
  }
}

function writeDbSync(db) {
  ensureDataDir();
  const tmp = `${dbPath()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, dbPath());
}

export function withDb(mutator) {
  const run = writeChain.then(async () => {
    const db = readDbSync();
    const result = await mutator(db);
    writeDbSync(db);
    return result;
  });
  writeChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

export function readCollection(name) {
  const db = readDbSync();
  return db[name] || [];
}

export function newId(prefix = "id") {
  return `${prefix}_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
}

export function nowIso() {
  return new Date().toISOString();
}
