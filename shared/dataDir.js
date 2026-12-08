import fs from "fs";
import path from "path";

/** Repo-root /data — shared by storefront + admin when Mongo is not configured. */
export function getDataDir() {
  if (process.env.INDOSPARK_DATA_DIR) {
    return path.resolve(process.env.INDOSPARK_DATA_DIR);
  }
  const cwd = process.cwd();
  if (path.basename(cwd).toLowerCase() === "admin") {
    return path.resolve(cwd, "..", "data");
  }
  return path.resolve(cwd, "data");
}

export function ensureDataDir() {
  const dir = getDataDir();
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}
