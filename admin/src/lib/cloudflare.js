import "server-only";
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";

export function isR2Configured() {
  return Boolean(
    process.env.CF_ACCOUNT_ID &&
      process.env.CF_R2_ACCESS_KEY_ID &&
      process.env.CF_R2_SECRET_ACCESS_KEY &&
      process.env.CF_R2_BUCKET_NAME &&
      process.env.CF_R2_PUBLIC_URL
  );
}

function getR2Client() {
  if (!isR2Configured()) {
    throw new Error(
      "Cloudflare R2 is not configured. Add CF_* vars to admin/.env"
    );
  }

  return new S3Client({
    region: "auto",
    endpoint: `https://${process.env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.CF_R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.CF_R2_SECRET_ACCESS_KEY,
    },
  });
}

function sanitizeFilename(name) {
  return String(name || "file")
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function publicUrlForKey(key) {
  const base = process.env.CF_R2_PUBLIC_URL.replace(/\/$/, "");
  return `${base}/${key}`;
}

/**
 * Upload a File/Blob buffer to Cloudflare R2.
 * @returns {{ url: string, key: string, contentType: string, size: number }}
 */
export async function uploadToR2(file, { folder = "products" } = {}) {
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = sanitizeFilename(file.name).split(".").pop() || "bin";
  const key = `${folder}/${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${ext}`;
  const contentType = file.type || "application/octet-stream";

  const client = getR2Client();
  await client.send(
    new PutObjectCommand({
      Bucket: process.env.CF_R2_BUCKET_NAME,
      Key: key,
      Body: bytes,
      ContentType: contentType,
    })
  );

  return {
    url: publicUrlForKey(key),
    key,
    contentType,
    size: bytes.length,
  };
}

export async function deleteFromR2(key) {
  if (!key || !isR2Configured()) return;
  const client = getR2Client();
  await client.send(
    new DeleteObjectCommand({
      Bucket: process.env.CF_R2_BUCKET_NAME,
      Key: key,
    })
  );
}

export function detectMediaType(fileOrUrl) {
  const name =
    typeof fileOrUrl === "string"
      ? fileOrUrl
      : fileOrUrl?.name || fileOrUrl?.type || "";
  if (/\.(mp4|webm|ogg|mov|m4v)$/i.test(name) || String(name).startsWith("video/")) {
    return "video";
  }
  return "image";
}
