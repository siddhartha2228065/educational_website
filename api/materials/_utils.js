import crypto from "node:crypto";
import { get, put } from "@vercel/blob";

export const INDEX_PATHNAME = "materials/_index.json";

export const ALLOWED_BOARDS = ["CBSE", "ICSE", "Both"];

export const ALLOWED_CLASSES = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

export const ALLOWED_TYPES = [
  "test-paper",
  "study-material",
  "notes",
  "sample-paper",
  "worksheet",
];

export const ALLOWED_CONTENT_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
];

export const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

export function parseJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

export function isBlobConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

export function isPinConfigured() {
  return Boolean(process.env.TEACHER_UPLOAD_PIN && process.env.TEACHER_UPLOAD_PIN.trim().length > 0);
}

export function verifyTeacherPin(req, bodyPin) {
  const expected = (process.env.TEACHER_UPLOAD_PIN || "").trim();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      error: "Teacher upload PIN is not configured on the server yet. Set TEACHER_UPLOAD_PIN in Vercel Environment Variables.",
    };
  }

  const headerPin = req.headers?.["x-teacher-pin"];
  const provided = String(Array.isArray(headerPin) ? headerPin[0] : headerPin || bodyPin || "").trim();

  if (!provided) {
    return { ok: false, status: 401, error: "Teacher passcode is required." };
  }

  const expectedBuf = Buffer.from(expected, "utf8");
  const providedBuf = Buffer.from(provided, "utf8");

  if (expectedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(expectedBuf, providedBuf)) {
    return { ok: false, status: 401, error: "Incorrect teacher passcode." };
  }

  return { ok: true };
}

export function isSafeBlobUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ""));
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname.endsWith(".blob.vercel-storage.com") ||
        parsed.hostname === "blob.vercel-storage.com")
    );
  } catch {
    return false;
  }
}

export async function readMaterialsIndex() {
  try {
    const result = await get(INDEX_PATHNAME, { access: "public", useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return [];
    }
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    // When index blob does not exist yet, return empty array
    if (
      err?.name === "BlobNotFoundError" ||
      String(err?.message || "").toLowerCase().includes("not found") ||
      err?.statusCode === 404
    ) {
      return [];
    }
    throw err;
  }
}

export async function writeMaterialsIndex(items) {
  await put(INDEX_PATHNAME, JSON.stringify(items), {
    access: "public",
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

export function sanitizeString(value, maxLen = 200) {
  return String(value ?? "").trim().replace(/\s+/g, " ").slice(0, maxLen);
}
