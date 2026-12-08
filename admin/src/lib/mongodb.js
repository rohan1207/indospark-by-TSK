import "server-only";
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

/** @type {{ conn: typeof mongoose | null, promise: Promise<typeof mongoose> | null }} */
const globalForMongoose = globalThis;

if (!globalForMongoose._mongooseCache) {
  globalForMongoose._mongooseCache = { conn: null, promise: null };
}

export function isMongoConfigured() {
  return Boolean(MONGODB_URI && !MONGODB_URI.includes("USER:PASSWORD"));
}

export async function connectMongo() {
  if (!isMongoConfigured()) {
    throw new Error(
      "MongoDB is not configured. Add MONGODB_URI to admin/.env"
    );
  }

  const cache = globalForMongoose._mongooseCache;

  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  cache.conn = await cache.promise;
  return cache.conn;
}
