import { handleUpload } from "@vercel/blob/client";
import {
  ALLOWED_CONTENT_TYPES,
  MAX_FILE_SIZE_BYTES,
  isBlobConfigured,
  parseJsonBody,
  verifyTeacherPin,
} from "./_utils.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!isBlobConfigured()) {
    return res.status(503).json({
      error: "Vercel Blob storage is not configured. Connect a Blob store to this project.",
    });
  }

  const body = parseJsonBody(req);

  try {
    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let payloadPin = "";
        if (clientPayload) {
          try {
            const parsed = JSON.parse(clientPayload);
            payloadPin = parsed?.pin || "";
          } catch {
            payloadPin = "";
          }
        }

        const pinCheck = verifyTeacherPin(req, payloadPin);
        if (!pinCheck.ok) {
          const err = new Error(pinCheck.error);
          err.statusCode = pinCheck.status;
          throw err;
        }

        if (!String(pathname || "").startsWith("materials/")) {
          const err = new Error("Invalid upload destination pathname.");
          err.statusCode = 400;
          throw err;
        }

        return {
          allowedContentTypes: ALLOWED_CONTENT_TYPES,
          maximumSizeInBytes: MAX_FILE_SIZE_BYTES,
          addRandomSuffix: true,
          cacheControlMaxAge: 60 * 60 * 24 * 30, // 30 days
        };
      },
      onUploadCompleted: async () => {
        // Metadata persistence is performed explicitly via POST /api/materials
        // after the client upload finishes so it works reliably in all environments.
      },
    });

    return res.status(200).json(jsonResponse);
  } catch (error) {
    const status = error?.statusCode && error.statusCode >= 400 && error.statusCode < 600
      ? error.statusCode
      : 400;
    return res.status(status).json({ error: error?.message || "Upload token generation failed." });
  }
}
