import { parseJsonBody, verifyTeacherPin, isBlobConfigured } from "./_utils.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = parseJsonBody(req);
  const check = verifyTeacherPin(req, body.pin);

  if (!check.ok) {
    return res.status(check.status).json({ ok: false, error: check.error });
  }

  return res.status(200).json({
    ok: true,
    blobConfigured: isBlobConfigured(),
  });
}
