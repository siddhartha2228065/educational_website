import { BRAND } from "../data/siteData";

export const QUICK_REPLIES = [
  { id: "fees", label: "Fees & Plans", prompt: "What are the fee plans?" },
  { id: "smart", label: "Smart Classes", prompt: "Tell me about Smart Classes" },
  { id: "classes", label: "Classes & Boards", prompt: "Which classes and boards do you teach?" },
  { id: "location", label: "Location & Timing", prompt: "Where is the campus and what are the timings?" },
  { id: "demo", label: "Book a Demo", prompt: "How do I book a demo class or enroll?" },
  { id: "whatsapp", label: "WhatsApp Us", prompt: "How can I contact on WhatsApp?" },
];

export const WELCOME_MESSAGE = {
  id: "welcome",
  role: "assistant",
  source: "smart",
  text: "Namaste! I'm the Learners Point Assistant. Ask me about **fees, CBSE & CISCE (ICSE/ISC) batches, Smart Classes, timings, enrollment, or location**—in English or Hinglish.",
  actions: [
    { label: "Enroll / Book Demo", to: "/enroll", primary: true },
    { label: "WhatsApp Desk", href: BRAND.whatsappHref },
  ],
};

const formatFeesText = () =>
  `Fees at **Learners Point** depend on the student's class (1–12), board (CBSE & CISCE (ICSE/ISC)), and subject combination.\n\nPlease confirm your exact fee amount with our desk at **${BRAND.phonePrimary}**, then enter that amount directly on our **/enroll** page to pay easily via UPI (GPay / PhonePe / Paytm) — or choose **Pay at Campus**.`;

const RULES = [
  {
    match: /(fee|fees|price|pricing|cost|charge|tuition|kitna|kitni|paisa|amount|discount|sibling)/i,
    reply: () => ({
      text: formatFeesText(),
      actions: [
        { label: "Pay / Enroll Online", to: "/enroll", primary: true },
        { label: "Confirm Fee on WhatsApp", href: `${BRAND.whatsappHref}?text=${encodeURIComponent("Hello Learners Point! I'd like to confirm exact monthly fees for my child's class and subjects.")}` },
      ],
    }),
  },
  {
    match: /(smart\s*class|digital\s*board|visual|animated|projector|video\s*lesson|screen)/i,
    reply: () => ({
      text: "Our **Smart Classes** pair personal table-side mentoring with interactive visual learning:\n• **Visual Concept Lessons** for Maths, Physics, and Biology\n• **Interactive Digital Board** for live step-by-step derivations\n• **Revision-Ready Recaps** & diagram sheets ahead of weekly tests\n\nWant to experience a session in person?",
      actions: [
        { label: "Book a Smart Class Demo", to: "/enroll", primary: true },
        { label: "View Programs", to: "/#services" },
      ],
    }),
  },
  {
    match: /(enroll|admission|join|register|apply|demo|trial|seat|form|pay|upi|qr|utr)/i,
    reply: () => ({
      text: "Enrolling takes under 2 minutes:\n1. Open our **Enrollment Page** and enter student & parent details.\n2. Enter the **fee amount you want to pay** (confirmed with our desk) and choose the payment purpose.\n3. Pay easily via **UPI** (GPay / PhonePe / Paytm) using the QR code or tap-to-pay link and enter your UTR — or choose **Pay at Campus**.\n4. Get an instant printable receipt & WhatsApp confirmation!",
      actions: [
        { label: "Go to Enrollment", to: "/enroll", primary: true },
        { label: "Ask on WhatsApp", href: BRAND.whatsappHref },
      ],
    }),
  },
  {
    match: /(class|classes|grade|cbse|icse|board|subject|math|science|physics|chem|bio|english|computer|social|syllabus)/i,
    reply: () => ({
      text: "We teach **CBSE & CISCE (ICSE/ISC)** students across **Classes 1 to 12**:\n• **Foundation Wing** (Classes 1–5): Maths, EVS/Science, English\n• **Middle School** (Classes 6–8): Maths, Integrated Science, Social Studies\n• **Board Excellence** (Classes 9–12): Physics, Chemistry, Biology, Maths, English & Computer Science\n\nAll batches stay small (~12:1 ratio) for personal attention.",
      actions: [
        { label: "Enroll for 2026–27", to: "/enroll", primary: true },
        { label: "See Achievers", to: "/achievers" },
      ],
    }),
  },
  {
    match: /(where|address|location|lucknow|golf\s*city|sushant|saryu|awadh|sevai|map|direction|kahan|kidhar|timing|time|hours|batch|schedule|morning|evening|kab)/i,
    reply: () => ({
      text: `We are located at:\n**${BRAND.address}**\n\n**Campus Hours:** Monday – Saturday. Message us to check the exact slot for your child's class.`,
      actions: [
        { label: "Open Google Maps", href: BRAND.mapsLink, primary: true },
        { label: "Ask Batch Timing", href: `${BRAND.whatsappHref}?text=${encodeURIComponent("Hello! Please share the available batch timings.")}` },
      ],
    }),
  },
  {
    match: /(test|exam|weekly|assignment|doubt|note|material|progress|parent|report|small\s*batch|ratio)/i,
    reply: () => ({
      text: "Every batch at Learners Point is built around:\n• **Weekly board-pattern tests** & regular assignments\n• **Small tables (~12:1)** so no student gets left behind\n• **Dedicated doubt clinics** & curated CBSE & CISCE (ICSE/ISC) notes\n• **Monthly parent progress reviews** with transparent score tracking",
      actions: [
        { label: "Explore Academic System", to: "/#services", primary: true },
        { label: "Book a Demo", to: "/enroll" },
      ],
    }),
  },
  {
    match: /(achiever|result|topper|score|rank|success|review|testimonial)/i,
    reply: () => ({
      text: "Learners Point is rated **5.0 ★ across 88 Google Reviews**! Top board achievers include **Riti Gupta (96.8%, Class 10 CBSE)**, **Vaishnavi (96.8%, Class 12)**, **Siddhant (96.2%, Class 12)**, **Nilapu Reddy (95.6%, Class 10 CBSE)**, and **Nidhi Srivastava (95%, Class 12)**. Browse all **26 real student results** in our Hall of Achievers!",
      actions: [
        { label: "Explore Hall of Achievers", to: "/achievers", primary: true },
      ],
    }),
  },
  {
    match: /(phone|call|number|contact|email|mail|whatsapp|talk|human|reach|connect|speak)/i,
    reply: () => ({
      text: `You can reach our Saryu Enclave, Awadh Vihar Yojna, Lucknow desk directly:\n• **Phone / WhatsApp:** ${BRAND.phonePrimary}\n• **Email:** ${BRAND.email}`,
      actions: [
        { label: "WhatsApp Now", href: BRAND.whatsappHref, primary: true },
        { label: "Call Desk", href: BRAND.phonePrimaryHref },
      ],
    }),
  },
  {
    match: /^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening)|hlo|hy)\b/i,
    reply: () => ({
      text: "Hello! Welcome to **Learners Point Coaching Centre** (Saryu Enclave, Awadh Vihar Yojna, Lucknow). How can I help you today? You can tap a quick option below or type your question in English or Hinglish.",
      actions: [
        { label: "Book a Demo", to: "/enroll", primary: true },
        { label: "WhatsApp Desk", href: BRAND.whatsappHref },
      ],
    }),
  },
  {
    match: /(thank|thanks|shukriya|dhanyavaad|great|awesome|ok|okay|bye)/i,
    reply: () => ({
      text: "You're very welcome! Let me know if you have any other questions about batches, fees, or Smart Classes. We look forward to welcoming you at our Saryu Enclave campus.",
      actions: [{ label: "Enroll Now", to: "/enroll", primary: true }],
    }),
  },
];

export const getSmartFallbackReply = (input) => {
  const q = input.trim();
  for (const rule of RULES) {
    if (rule.match.test(q)) {
      return { ...rule.reply(), source: "smart" };
    }
  }
  return {
    source: "smart",
    text: "I can help best with **fees, CBSE & CISCE (ICSE/ISC) classes, Smart Classes, batch timings, enrollment, UPI payment, and campus location**. For a specific subject doubt or custom batch inquiry, our faculty would be happy to assist directly on WhatsApp or at our Lucknow desk.",
    actions: [
      { label: "WhatsApp Faculty", href: `${BRAND.whatsappHref}?text=${encodeURIComponent(`Hello Learners Point! Question: ${q}`)}`, primary: true },
      { label: "Enroll / Inquire", to: "/enroll" },
    ],
  };
};

// Infer subtle helpful CTA buttons for live LLM responses
const inferActionsForText = (query) => {
  const q = query.toLowerCase();
  if (/fee|price|enroll|admission|upi|demo|join/.test(q)) {
    return [{ label: "Go to Enrollment", to: "/enroll", primary: true }];
  }
  if (/map|address|where|location|kahan/.test(q)) {
    return [{ label: "Open Google Maps", href: BRAND.mapsLink, primary: true }];
  }
  if (/achiever|result|topper/.test(q)) {
    return [{ label: "View Achievers", to: "/achievers", primary: true }];
  }
  return [];
};

/**
 * Hybrid responder: tries server-side /api/chat first (with a fast timeout),
 * and seamlessly falls back to the instant built-in Smart Knowledge Base.
 */
export const getAssistantReply = async (history, userText, { preferSmart = false } = {}) => {
  if (preferSmart) {
    return getSmartFallbackReply(userText);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5500);

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [...history.slice(-8), { role: "user", content: userText }].map((m) => ({
          role: m.role,
          content: m.text || m.content || "",
        })),
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return getSmartFallbackReply(userText);
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      // Plain static dev server returns index.html on unknown routes
      return getSmartFallbackReply(userText);
    }

    const data = await res.json();
    if (data?.reply && typeof data.reply === "string") {
      return {
        text: data.reply.trim(),
        source: "ai",
        provider: data.provider || "ai",
        actions: inferActionsForText(userText),
      };
    }
  } catch {
    // Graceful fallback to instant knowledge base
  } finally {
    clearTimeout(timeoutId);
  }

  return getSmartFallbackReply(userText);
};
