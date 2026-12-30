import crypto from "node:crypto";
import { del } from "@vercel/blob";
import {
  ALLOWED_BOARDS,
  ALLOWED_CLASSES,
  ALLOWED_TYPES,
  isBlobConfigured,
  isPinConfigured,
  isSafeBlobUrl,
  parseJsonBody,
  readMaterialsIndex,
  sanitizeString,
  verifyTeacherPin,
  writeMaterialsIndex,
} from "./_utils.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    if (!isBlobConfigured()) {
      return res.status(200).json({
        configured: false,
        pinConfigured: isPinConfigured(),
        materials: [],
      });
    }

    try {
      const materials = await readMaterialsIndex();
      return res.status(200).json({
        configured: true,
        pinConfigured: isPinConfigured(),
        materials,
      });
    } catch (error) {
      console.error("Failed to read materials index:", error);
      return res.status(500).json({ error: "Unable to load study materials right now." });
    }
  }

  if (!isBlobConfigured()) {
    return res.status(503).json({
      error: "Vercel Blob storage is not configured on the server yet.",
    });
  }

  if (req.method === "POST") {
    const body = parseJsonBody(req);
    const pinCheck = verifyTeacherPin(req, body.pin);
    if (!pinCheck.ok) {
      return res.status(pinCheck.status).json({ error: pinCheck.error });
    }

    const title = sanitizeString(body.title, 140);
    const description = sanitizeString(body.description, 400);
    const subject = sanitizeString(body.subject, 80);
    const uploadedBy = sanitizeString(body.uploadedBy || "Learners Point Faculty", 80);
    const type = sanitizeString(body.type, 40);
    const board = sanitizeString(body.board, 20);
    const classLevel = sanitizeString(body.classLevel, 20);
    const fileName = sanitizeString(body.fileName, 180);
    const fileType = sanitizeString(body.fileType || "application/pdf", 120);
    const fileSize = Number.isFinite(Number(body.fileSize)) && Number(body.fileSize) > 0
      ? Math.round(Number(body.fileSize))
      : 0;
    const url = String(body.url || "").trim();
    const pathname = sanitizeString(body.pathname, 260);

    if (!title) {
      return res.status(400).json({ error: "Title is required." });
    }
    if (!ALLOWED_TYPES.includes(type)) {
      return res.status(400).json({ error: "Invalid material type." });
    }
    if (!ALLOWED_BOARDS.includes(board)) {
      return res.status(400).json({ error: "Invalid board selection." });
    }
    if (!ALLOWED_CLASSES.includes(classLevel)) {
      return res.status(400).json({ error: "Invalid class selection." });
    }
    if (!subject) {
      return res.status(400).json({ error: "Subject is required." });
    }
    if (!isSafeBlobUrl(url)) {
      return res.status(400).json({ error: "Invalid uploaded file URL." });
    }
    if (!pathname.startsWith("materials/")) {
      return res.status(400).json({ error: "Invalid file pathname." });
    }

    const newItem = {
      id: crypto.randomUUID(),
      title,
      description,
      type,
      board,
      classLevel,
      subject,
      fileName: fileName || pathname.split("/").pop() || "document.pdf",
      fileType,
      fileSize,
      url,
      pathname,
      uploadedBy,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = await readMaterialsIndex();
      const updated = [newItem, ...existing];
      await writeMaterialsIndex(updated);
      return res.status(201).json({ material: newItem });
    } catch (error) {
      console.error("Failed to save material metadata:", error);
      return res.status(500).json({ error: "File uploaded, but failed to save metadata." });
    }
  }

  if (req.method === "DELETE") {
    const body = parseJsonBody(req);
    const pinCheck = verifyTeacherPin(req, body.pin);
    if (!pinCheck.ok) {
      return res.status(pinCheck.status).json({ error: pinCheck.error });
    }

    const id = sanitizeString(req.query?.id || body.id, 100);
    if (!id) {
      return res.status(400).json({ error: "Material id is required." });
    }

    try {
      const existing = await readMaterialsIndex();
      const target = existing.find((item) => item.id === id);
      if (!target) {
        return res.status(404).json({ error: "Material not found." });
      }

      if (target.url && isSafeBlobUrl(target.url)) {
        try {
          await del(target.url);
        } catch (delErr) {
          console.warn("Blob delete warning (continuing index removal):", delErr?.message);
        }
      }

      const updated = existing.filter((item) => item.id !== id);
      await writeMaterialsIndex(updated);
      return res.status(200).json({ deletedId: id });
    } catch (error) {
      console.error("Failed to delete material:", error);
      return res.status(500).json({ error: "Unable to delete material right now." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
