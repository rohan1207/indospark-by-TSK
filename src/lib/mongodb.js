import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

const globalForMongoose = globalThis;

if (!globalForMongoose._mongooseCache) {
  globalForMongoose._mongooseCache = { conn: null, promise: null };
}

export function isMongoConfigured() {
  return Boolean(MONGODB_URI && !MONGODB_URI.includes("USER:PASSWORD"));
}

export async function connectMongo() {
  if (!isMongoConfigured()) return null;

  const cache = globalForMongoose._mongooseCache;
  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
  }

  cache.conn = await cache.promise;
  return cache.conn;
}
