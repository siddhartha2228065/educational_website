// Serverless endpoint for Vercel / compatible Node hosting.
// Set OPENAI_API_KEY or GEMINI_API_KEY in your server environment variables
// (do NOT use the VITE_ prefix so secret keys stay hidden from the browser).

const SYSTEM_PROMPT = `You are the friendly, concise virtual assistant for Learners Point Coaching Centre in Saryu Enclave, Awadh Vihar Yojna, Lucknow, Uttar Pradesh (Est. 2010).

Key facts (use these accurately; never invent policies or unverified promises):
- Boards & Classes: CBSE & CISCE (ICSE/ISC) coaching for Classes 1–12.
- Wings: Foundation Wing (Classes 1–5), Middle School (Classes 6–8), High School Board Prep (Classes 9–10), Senior Secondary Prep (Classes 11–12).
- Subjects: Mathematics, Science (Physics, Chemistry, Biology), English & Literature, Social Studies, Computer Science.
- Strengths: Small batches (~12:1 student-to-mentor ratio), weekly board-pattern tests, regular assignments, dedicated doubt solving, friendly environment, individual attention, Smart Classes (visual concept lessons, interactive digital board, revision-ready recaps), monthly parent progress reviews.
- Fees: Tuition varies by class (1–12), board (CBSE & CISCE (ICSE/ISC)), and subject combination. Do NOT invent fixed prices—guide parents to confirm the exact fee with +91 79913 03202 and then enter their exact amount directly on /enroll.
- Enrollment & Payment: Parents can enroll at /enroll, enter the custom amount they want to pay (with payment purpose like Monthly Tuition Fee, Admission / Seat Booking, etc.), pay via UPI (GPay/PhonePe/Paytm) using the QR code or UPI ID aishwaryagupta62601@okicici, enter their UTR number for a receipt, or choose "Pay at Campus".
- Address: Saryu Enclave, Awadh Vihar Yojna, Lucknow, Sevai, Uttar Pradesh 226002.
- Contact: Phone / WhatsApp +91 79913 03202, email learnerspoint202@gmail.com.
- Google Rating: 5.0 ★ across 88 verified Google Reviews (praising Rohit Sir's clear Maths/Science explanations, weekly tests, doubt solving, and positive environment).
- Top Real Board Achievers (26 listed at /achievers): Riti Gupta (96.8%, Class 10 CBSE 2024–25), Vaishnavi (96.8%, Class 12 2024–25), Siddhant (96.2%, Class 12 2024–25), Nilapu Reddy (95.6%, Class 10 CBSE 2024–25), Nidhi Srivastava (95%, Class 12 Alumni), Apoorva Bhusan (94.6%, Class 10 CBSE 2024–25).
- Hours: Monday–Saturday.

Behavior guidelines:
- Reply warmly and concisely (2–4 short sentences or a tight bullet list).
- Support both English and Hinglish seamlessly if the user writes in Hinglish.
- You may also give brief, helpful explanations for basic school Maths/Science doubts.
- For final batch timings, sibling discounts, or exact subject-combo fees, suggest calling/WhatsApping +91 79913 03202 or visiting /enroll.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (!openaiKey && !geminiKey) {
    return res.status(503).json({ error: "AI provider not configured" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    const messages = rawMessages
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 800) }))
      .filter((m) => m.content.length > 0);

    if (messages.length === 0) {
      return res.status(400).json({ error: "Missing messages" });
    }

    if (openaiKey) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
          temperature: 0.5,
          max_tokens: 350,
        }),
      });

      if (!response.ok) {
        return res.status(502).json({ error: "Upstream AI request failed" });
      }

      const data = await response.json();
      const reply = data?.choices?.[0]?.message?.content?.trim();
      if (!reply) {
        return res.status(502).json({ error: "Empty AI reply" });
      }
      return res.status(200).json({ reply, provider: "openai" });
    }

    // Gemini fallback if GEMINI_API_KEY is configured instead
    const geminiContents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-2.0-flash"}:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: geminiContents,
          generationConfig: { temperature: 0.5, maxOutputTokens: 350 },
        }),
      }
    );

    if (!geminiRes.ok) {
      return res.status(502).json({ error: "Upstream Gemini request failed" });
    }

    const geminiData = await geminiRes.json();
    const reply = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      return res.status(502).json({ error: "Empty Gemini reply" });
    }
    return res.status(200).json({ reply, provider: "gemini" });
  } catch {
    return res.status(500).json({ error: "Chat service error" });
  }
}
