import { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  BookOpen,
  MessageSquare,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Check,
  QrCode,
  Download,
  Printer,
  MessageCircle,
  Loader2,
  Sparkles,
  Receipt,
  IndianRupee,
} from "lucide-react";
import QR from "../../assets/QR.jpg";
import {
  BRAND,
  PAYMENT_PURPOSE_OPTIONS,
  CLASS_OPTIONS,
  BOARD_OPTIONS,
  UPI_APPS,
  INITIAL_FEE_STUDENTS,
} from "../../data/siteData";

const generateEnrollmentId = () => {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `LP-${year}-${suffix}`;
};

const syncToFeeTracker = ({ enrollmentId, form, numericAmount, paymentMode, utr }) => {
  try {
    const existingRaw = localStorage.getItem("studentFeeData");
    let list = INITIAL_FEE_STUDENTS;
    if (existingRaw) {
      const parsed = JSON.parse(existingRaw);
      if (Array.isArray(parsed)) list = parsed;
    }

    const today = new Date().toISOString().split("T")[0];
    const newRecord = {
      id: Date.now(),
      name: form.studentName.trim(),
      grade: `${form.studentClass} (${form.board})`,
      feeAmount: numericAmount > 0 ? numericAmount : 0,
      paid: false,
      dueDate: today,
      paymentDate: null,
      enrollmentId,
      phone: form.phone.trim(),
      utr: paymentMode === "upi" ? utr.trim().toUpperCase() : null,
      paymentNote:
        paymentMode === "upi"
          ? `${form.paymentPurpose} · UPI (${form.upiApp})`
          : "Inquiry — Pay at campus",
    };

    localStorage.setItem("studentFeeData", JSON.stringify([newRecord, ...list]));
    return true;
  } catch {
    return false;
  }
};

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const INITIAL_FORM = {
  studentName: "",
  phone: "",
  studentClass: "",
  board: "CBSE",
  paymentPurpose: PAYMENT_PURPOSE_OPTIONS[0],
  customAmount: "",
  message: "",
  upiApp: "Google Pay",
  utr: "",
};

const EnrollPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isPayMode = searchParams.get("mode") === "pay";
  const [step, setStep] = useState("details"); // "details" | "payment" | "receipt"
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitWarning, setSubmitWarning] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [enrollmentId, setEnrollmentId] = useState(() => generateEnrollmentId());

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [isPayMode]);

  useEffect(() => {
    if (isPayMode) {
      setForm((prev) => ({
        ...prev,
        paymentPurpose: prev.paymentPurpose || PAYMENT_PURPOSE_OPTIONS[0],
      }));
    }
  }, [isPayMode]);

  const switchMode = (mode) => {
    setErrors({});
    setStep("details");
    if (mode === "pay") {
      setSearchParams({ mode: "pay" });
    } else {
      setSearchParams({});
    }
  };

  const numericAmount = useMemo(() => {
    const cleaned = String(form.customAmount || "").replace(/[^\d.]/g, "");
    const val = parseFloat(cleaned);
    return Number.isFinite(val) && val > 0 ? Math.round(val) : 0;
  }, [form.customAmount]);

  const copyValue = (text, key) => {
    const showCopied = () => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    };

    const fallbackCopy = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) showCopied();
      } catch {
        // Ignore if copy is blocked
      }
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateDetails = ({ requireAmount = false } = {}) => {
    const nextErrors = {};
    if (!form.studentName.trim()) {
      nextErrors.studentName = "Please enter the student's full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    const cleanTen = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(cleanTen)) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.studentClass) {
      nextErrors.studentClass = "Please select the student's class.";
    }
    if (!form.board) {
      nextErrors.board = "Please select a board.";
    }
    if (requireAmount) {
      if (!form.customAmount.trim() || numericAmount < 1) {
        nextErrors.customAmount = "Enter the fee amount you want to pay (₹).";
      } else if (numericAmount > 500000) {
        nextErrors.customAmount = "Please enter a valid amount up to ₹5,00,000.";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validatePayment = () => {
    const nextErrors = {};
    if (numericAmount < 1) {
      nextErrors.customAmount = "Enter the fee amount you paid.";
    }
    const cleanedUtr = form.utr.trim().replace(/\s+/g, "");
    if (!cleanedUtr) {
      nextErrors.utr = "Enter your UPI Transaction ID / UTR to confirm payment.";
    } else if (!/^[A-Za-z0-9]{8,24}$/.test(cleanedUtr)) {
      nextErrors.utr = "UTR should be 8–24 letters or digits (usually a 12-digit number).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goToPayment = () => {
    if (!validateDetails({ requireAmount: true })) return;
    setSubmitWarning("");
    setStep("payment");
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const submitEnrollment = async (paymentMode) => {
    if (paymentMode === "upi") {
      if (!validateDetails({ requireAmount: true }) || !validatePayment()) return;
    } else {
      if (!validateDetails({ requireAmount: false })) return;
    }

    setSubmitting(true);
    setSubmitWarning("");

    const submittedAt = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const cleanPhone = form.phone.trim();
    const cleanUtr = paymentMode === "upi" ? form.utr.trim().toUpperCase() : "";
    const formattedAmount = numericAmount > 0 ? formatINR(numericAmount) : "To be confirmed at campus";

    const payload = {
      _subject:
        paymentMode === "upi"
          ? `New Enrollment + UPI Payment [${enrollmentId}] — ${form.studentName} (${formattedAmount})`
          : `New Admission Inquiry [${enrollmentId}] — ${form.studentName}`,
      _template: "table",
      _captcha: "false",
      "Enrollment ID": enrollmentId,
      "Student Name": form.studentName.trim(),
      Phone: cleanPhone,
      Class: form.studentClass,
      Board: form.board,
      "Payment Purpose": form.paymentPurpose,
      "Amount Entered": formattedAmount,
      "Payment Status":
        paymentMode === "upi"
          ? "UPI Submitted — Pending Verification"
          : "Inquiry Only — Pay at Campus",
      "UPI App": paymentMode === "upi" ? form.upiApp : "N/A",
      "UTR / Transaction ID": paymentMode === "upi" ? cleanUtr : "N/A",
      "Learning Goals / Notes": form.message.trim() || "—",
      "Submitted At": submittedAt,
    };

    const syncedToTracker = syncToFeeTracker({
      enrollmentId,
      form,
      numericAmount,
      paymentMode,
      utr: cleanUtr,
    });

    let emailSent = false;
    let emailErrorMsg = "";
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${BRAND.enrollmentEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === "true" || data.success === true)) {
        emailSent = true;
      } else {
        emailErrorMsg =
          data.message ||
          "Email notification could not be confirmed automatically. Please share your receipt on WhatsApp for instant confirmation.";
      }
    } catch {
      emailErrorMsg =
        "The email server took too long or could not be reached. Your receipt is saved locally—please tap 'Send Confirmation on WhatsApp' below so our desk receives it instantly.";
    } finally {
      clearTimeout(timeoutId);
    }

    setReceipt({
      enrollmentId,
      submittedAt,
      paymentMode,
      paymentPurpose: form.paymentPurpose,
      amount: numericAmount,
      formattedAmount,
      studentName: form.studentName.trim(),
      phone: cleanPhone,
      studentClass: form.studentClass,
      board: form.board,
      upiApp: form.upiApp,
      utr: cleanUtr,
      message: form.message.trim(),
      emailSent,
      syncedToTracker,
    });

    if (!emailSent && emailErrorMsg) {
      setSubmitWarning(emailErrorMsg);
    }

    setSubmitting(false);
    setStep("receipt");
    window.scrollTo({ top: 100, behavior: "smooth" });
  };

  const whatsappConfirmUrl = useMemo(() => {
    if (!receipt) return BRAND.whatsappHref;
    const lines = [
      `Hello Learners Point! Here are my enrollment details:`,
      `Enrollment ID: ${receipt.enrollmentId}`,
      `Student: ${receipt.studentName}`,
      `Phone: ${receipt.phone}`,
      `Class & Board: ${receipt.studentClass} (${receipt.board})`,
      `Purpose: ${receipt.paymentPurpose}`,
      `Amount: ${receipt.formattedAmount}`,
      receipt.paymentMode === "upi"
        ? `Payment: UPI Submitted via ${receipt.upiApp} | UTR: ${receipt.utr}`
        : `Payment: Will pay at campus`,
    ];
    return `${BRAND.whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [receipt]);

  const startFresh = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setReceipt(null);
    setSubmitWarning("");
    setEnrollmentId(generateEnrollmentId());
    setStep("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stepIndex = step === "details" ? 1 : step === "payment" ? 2 : 3;

  return (
    <section className="min-h-screen bg-canvas pt-28 pb-24 sm:pt-32 paper-texture print:pt-6 print:pb-6 print:bg-white">
      <div className="editorial-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-10 print:hidden"
        >
          <span className="eyebrow">
            <span className="h-px w-6 bg-brass-500" />
            {isPayMode
              ? "Online Fee Payment · Direct UPI"
              : "Admissions · 2026–27"}
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-ink leading-[1.08]">
            {isPayMode ? (
              <>
                Pay student fees{" "}
                <span className="italic font-normal text-forest-700">quickly &amp; securely.</span>
              </>
            ) : (
              <>
                Start your child&apos;s{" "}
                <span className="italic font-normal text-forest-700">learning journey.</span>
              </>
            )}
          </h1>
          <p className="mt-4 text-base text-ink-secondary leading-relaxed">
            {isPayMode
              ? "Enter the student's details and fee amount to pay directly via UPI (Google Pay, PhonePe, Paytm, or QR), then share your UTR receipt on WhatsApp."
              : "Enter the student's details to submit an admission inquiry. Our Lucknow desk will confirm subjects, schedule, and fees with you directly."}
          </p>

          {/* Mode Toggle */}
          {step === "details" && (
            <div className="mt-5 inline-flex rounded-full border border-ink/10 bg-white/85 p-1 shadow-sm">
              <button
                type="button"
                onClick={() => switchMode("enroll")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  !isPayMode
                    ? "bg-forest-700 text-canvas shadow-sm"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                New Admission
              </button>
              <button
                type="button"
                onClick={() => switchMode("pay")}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isPayMode
                    ? "bg-forest-700 text-canvas shadow-sm"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                <IndianRupee className="h-3 w-3" />
                <span>Pay Fees</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Progress Stepper (shown in Pay Fees mode or after submission) */}
        {(isPayMode || step !== "details") && (
          <div className="mb-8 flex flex-wrap items-center gap-3 print:hidden">
            {[
              { n: 1, key: "details", label: "Student Details & Amount" },
              { n: 2, key: "payment", label: "UPI Payment" },
              { n: 3, key: "receipt", label: "Receipt & WhatsApp" },
            ].map((item, idx) => {
              const isCurrent = stepIndex === item.n;
              const isDone = stepIndex > item.n;
              return (
                <div key={item.key} className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={item.n === 3 || (item.n === 2 && step === "receipt")}
                    onClick={() => {
                      if (item.n === 1 && step === "payment") setStep("details");
                    }}
                    className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                      isCurrent
                        ? "border-forest-700 bg-forest-700 text-canvas shadow-sm"
                        : isDone
                        ? "border-forest-700/25 bg-forest-50 text-forest-800"
                        : "border-ink/10 bg-white text-ink-muted"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] ${
                        isCurrent
                          ? "bg-white/20 text-canvas"
                          : isDone
                          ? "bg-forest-700 text-canvas"
                          : "bg-canvas-muted text-ink-muted"
                      }`}
                    >
                      {isDone ? <Check className="h-3 w-3" /> : item.n}
                    </span>
                    <span>{item.label}</span>
                  </button>
                  {idx < 2 && <span className="hidden sm:block h-px w-8 bg-ink/15" />}
                </div>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Main Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className={`${
              step === "receipt" ? "lg:col-span-12 max-w-3xl mx-auto w-full" : "lg:col-span-7"
            } bento-card p-6 sm:p-9 print:shadow-none print:border-ink/20`}
          >
            <AnimatePresence mode="wait">
              {/* STEP 1: DETAILS & CUSTOM AMOUNT */}
              {step === "details" && (
                <motion.div
                  key="step-details"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-ink/[0.08] pb-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Step 01 · Ref {enrollmentId}
                      </p>
                      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-ink">
                        Student Details
                      </h2>
                    </div>
                  </div>

                  {/* Student & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                      >
                        <User className="h-3.5 w-3.5 text-forest-700" />
                        Student Full Name *
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        value={form.studentName}
                        onChange={(e) => updateField("studentName", e.target.value)}
                        placeholder="e.g., Aarav Sharma"
                        className={`w-full rounded-xl border ${
                          errors.studentName ? "border-red-400 bg-red-50/30" : "border-ink/15 bg-canvas/50"
                        } px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15`}
                      />
                      {errors.studentName && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                      >
                        <Phone className="h-3.5 w-3.5 text-forest-700" />
                        WhatsApp / Mobile Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="10-digit mobile number"
                        className={`w-full rounded-xl border ${
                          errors.phone ? "border-red-400 bg-red-50/30" : "border-ink/15 bg-canvas/50"
                        } px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15 tabular-nums`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Class & Board */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="studentClass"
                        className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-forest-700" />
                        Class *
                      </label>
                      <select
                        id="studentClass"
                        value={form.studentClass}
                        onChange={(e) => updateField("studentClass", e.target.value)}
                        className={`w-full rounded-xl border ${
                          errors.studentClass ? "border-red-400 bg-red-50/30" : "border-ink/15 bg-canvas/50"
                        } px-3.5 py-3 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none`}
                      >
                        <option value="">Select class</option>
                        {CLASS_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      {errors.studentClass && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.studentClass}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="board"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                      >
                        Board *
                      </label>
                      <select
                        id="board"
                        value={form.board}
                        onChange={(e) => updateField("board", e.target.value)}
                        className="w-full rounded-xl border border-ink/15 bg-canvas/50 px-3.5 py-3 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                      >
                        {BOARD_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Custom Payment Amount Section (Pay Fees mode only) */}
                  {isPayMode && (
                    <div className="rounded-2xl border border-forest-700/15 bg-forest-50/55 p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-forest-900">
                          <IndianRupee className="h-3.5 w-3.5 text-forest-700" />
                          Enter Amount You Want to Pay
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted">
                          Direct UPI payment
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="customAmount"
                            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                          >
                            Amount (₹ INR)
                          </label>
                          <div className="relative">
                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-lg font-semibold text-forest-800">
                              ₹
                            </span>
                            <input
                              id="customAmount"
                              type="number"
                              inputMode="numeric"
                              min="1"
                              max="500000"
                              step="1"
                              value={form.customAmount}
                              onChange={(e) => updateField("customAmount", e.target.value)}
                              placeholder="e.g., 2000"
                              className={`w-full rounded-xl border ${
                                errors.customAmount
                                  ? "border-red-400 bg-red-50/40"
                                  : "border-ink/15 bg-white"
                              } pl-9 pr-4 py-3 font-display text-lg font-semibold text-ink placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-ink-muted/70 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15 tabular-nums`}
                            />
                          </div>
                          {errors.customAmount && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.customAmount}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="paymentPurpose"
                            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                          >
                            Payment For
                          </label>
                          <select
                            id="paymentPurpose"
                            value={form.paymentPurpose}
                            onChange={(e) => updateField("paymentPurpose", e.target.value)}
                            className="w-full rounded-xl border border-ink/15 bg-white px-3.5 py-3 text-sm text-ink focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                          >
                            {PAYMENT_PURPOSE_OPTIONS.map((purpose) => (
                              <option key={purpose} value={purpose}>
                                {purpose}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <p className="text-xs text-ink-secondary leading-relaxed">
                        Not sure about the exact fee? Call or WhatsApp{" "}
                        <a
                          href={BRAND.phonePrimaryHref}
                          className="font-semibold text-forest-800 hover:underline tabular-nums"
                        >
                          {BRAND.phonePrimary}
                        </a>
                        .
                      </p>
                    </div>
                  )}

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-forest-700" />
                      Subjects Needed or Questions (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="e.g., Maths & Science focus, preparing for Class 10 board exams..."
                      className="w-full rounded-xl border border-ink/15 bg-canvas/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15 resize-none"
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    {isPayMode ? (
                      <button
                        type="button"
                        onClick={goToPayment}
                        className="btn-primary flex-1 py-3.5"
                      >
                        <QrCode className="h-4 w-4" />
                        <span>
                          {numericAmount > 0
                            ? `Continue to UPI · ${formatINR(numericAmount)}`
                            : "Proceed to Pay via UPI"}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => submitEnrollment("campus")}
                        className="btn-primary flex-1 py-3.5 disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Admission Inquiry</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: SMART UPI PAYMENT */}
              {step === "payment" && (
                <motion.div
                  key="step-payment"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-ink/[0.08] pb-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Step 02 · Ref {enrollmentId}
                      </p>
                      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-ink">
                        Complete UPI Payment
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("details")}
                      className="inline-flex items-center gap-1 rounded-full border border-ink/10 px-3 py-1.5 text-xs font-medium text-ink-secondary hover:bg-canvas-muted"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>

                  {/* Summary Pill */}
                  <div className="rounded-2xl border border-forest-700/15 bg-forest-50/70 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {form.studentName} · {form.studentClass} ({form.board})
                      </p>
                      <p className="text-xs text-ink-secondary mt-0.5">
                        {form.paymentPurpose}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Payable Amount
                      </p>
                      <p className="font-display text-2xl font-semibold text-forest-800 tabular-nums">
                        {formatINR(numericAmount)}
                      </p>
                    </div>
                  </div>

                  {/* QR & Direct Copy-UPI Payment (Recommended — avoids browser-link alerts) */}
                  <div className="flex flex-col items-center rounded-2xl border border-ink/[0.08] bg-canvas-muted/60 p-6 text-center">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest-700">
                      Recommended · Scan QR or Pay Directly in Your UPI App
                    </p>
                    <div className="mt-4 rounded-2xl border border-ink/10 bg-white qr-light p-3 shadow-editorial">
                      <img
                        src={QR}
                        alt="Learners Point UPI Payment QR Code"
                        className="h-48 w-48 sm:h-52 sm:w-52 object-contain"
                      />
                    </div>

                    <a
                      href={QR}
                      download="Learners-Point-UPI-QR.jpg"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-900 hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Save QR Image (scan from gallery)</span>
                    </a>

                    {/* Copyable UPI ID + Amount */}
                    <div className="mt-5 w-full max-w-md border-t border-ink/10 pt-5 space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Or copy &amp; pay inside Google Pay / PhonePe / Paytm
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => copyValue(BRAND.upiId, "upi")}
                          className="inline-flex items-center gap-2 rounded-full border border-forest-700/25 bg-white px-4 py-2.5 text-xs font-mono font-medium text-ink shadow-sm hover:border-forest-700 hover:bg-forest-50 transition-colors"
                        >
                          <span>{BRAND.upiId}</span>
                          {copiedKey === "upi" ? (
                            <span className="inline-flex items-center gap-1 font-sans text-forest-700 font-semibold">
                              <Check className="h-3.5 w-3.5" />
                              Copied
                            </span>
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-forest-700" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => copyValue(String(numericAmount), "amt")}
                          className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-xs font-semibold text-ink shadow-sm hover:border-forest-700/35 hover:bg-forest-50 transition-colors tabular-nums"
                        >
                          <span>
                            {copiedKey === "amt"
                              ? `Copied ${formatINR(numericAmount)}`
                              : `Copy ${formatINR(numericAmount)}`}
                          </span>
                          {copiedKey === "amt" ? (
                            <Check className="h-3.5 w-3.5 text-forest-700" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-ink-muted" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Bank Recipient Reminder */}
                    <div className="mt-5 w-full max-w-md rounded-xl border border-forest-700/15 bg-white/85 px-4 py-3 text-left text-xs leading-relaxed text-ink-secondary">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                        <p>
                          <strong className="text-forest-900">Paying safely:</strong> Open your UPI app directly and paste{" "}
                          <span className="font-mono text-ink">{BRAND.upiId}</span> (or scan the saved QR). Before confirming, verify the bank account holder name displayed by your app. Paying inside the app avoids browser-link safeguard alerts.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* UTR Entry */}
                  <div className="rounded-2xl border border-ink/[0.08] bg-white p-5 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-brass-600" />
                      <h3 className="text-sm font-semibold text-ink">
                        After paying, enter your transaction reference
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="upiApp"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                        >
                          UPI App Used
                        </label>
                        <select
                          id="upiApp"
                          value={form.upiApp}
                          onChange={(e) => updateField("upiApp", e.target.value)}
                          className="w-full rounded-xl border border-ink/15 bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                        >
                          {UPI_APPS.map((app) => (
                            <option key={app} value={app}>
                              {app}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="utr"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary"
                        >
                          UTR / UPI Transaction ID *
                        </label>
                        <input
                          id="utr"
                          type="text"
                          value={form.utr}
                          onChange={(e) => updateField("utr", e.target.value)}
                          placeholder="e.g., 435612349876"
                          className={`w-full rounded-xl border ${
                            errors.utr ? "border-red-400 bg-red-50/30" : "border-ink/15 bg-canvas/50"
                          } px-3.5 py-2.5 text-sm font-mono text-ink placeholder:font-sans placeholder:text-ink-muted/70 focus:border-forest-700 focus:bg-white focus:outline-none`}
                        />
                        {errors.utr && (
                          <p className="mt-1.5 text-xs text-red-600">{errors.utr}</p>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-ink-muted leading-relaxed">
                      Find the 12-digit UTR / UPI Ref No. on your payment confirmation screen. Our desk verifies it against the bank statement and sends your official admission confirmation.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => submitEnrollment("campus")}
                      disabled={submitting}
                      className="btn-secondary flex-1 py-3.5 text-xs sm:text-sm"
                    >
                      Pay at Campus Instead
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => submitEnrollment("upi")}
                      className="btn-primary flex-1 py-3.5 disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Confirming Enrollment...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Confirm Payment &amp; Get Receipt</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: RECEIPT */}
              {step === "receipt" && receipt && (
                <motion.div
                  key="step-receipt"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-7"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink/[0.08] pb-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                        <Receipt className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest-700">
                          Enrollment Recorded · {receipt.enrollmentId}
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-medium text-ink">
                          {receipt.paymentMode === "upi"
                            ? "Payment Details Received"
                            : "Admission Inquiry Received"}
                        </h2>
                        <p className="mt-1 text-sm text-ink-secondary">
                          Submitted on {receipt.submittedAt}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`self-start rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] ${
                        receipt.paymentMode === "upi"
                          ? "bg-brass-100 text-brass-600"
                          : "bg-forest-50 text-forest-800"
                      }`}
                    >
                      {receipt.paymentMode === "upi"
                        ? "Pending Verification"
                        : "Pay at Campus"}
                    </span>
                  </div>

                  {submitWarning && (
                    <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 print:hidden">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                      <p>{submitWarning}</p>
                    </div>
                  )}

                  {/* Receipt Summary Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-ink/[0.08] bg-canvas/70 p-6">
                    {[
                      ["Student Name", receipt.studentName],
                      ["Mobile Number", receipt.phone],
                      ["Class & Board", `${receipt.studentClass} · ${receipt.board}`],
                      [
                        isPayMode || receipt.paymentMode === "upi" ? "Payment For" : "Request Type",
                        receipt.paymentMode === "upi"
                          ? `${receipt.paymentPurpose} (${receipt.formattedAmount})`
                          : "Admission Inquiry",
                      ],
                      [
                        "Payment Reference",
                        receipt.paymentMode === "upi"
                          ? `${receipt.upiApp} · UTR ${receipt.utr}`
                          : "To be paid at campus",
                      ],
                    ].map(([label, val]) => (
                      <div key={label}>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                          {label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ink break-words">
                          {val}
                        </p>
                      </div>
                    ))}
                  </div>

                  {receipt.message && (
                    <div className="rounded-2xl border border-ink/[0.08] bg-white p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Notes
                      </p>
                      <p className="mt-1 text-sm text-ink-secondary">{receipt.message}</p>
                    </div>
                  )}

                  {receipt.syncedToTracker && (
                    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-forest-700/15 bg-forest-50/70 px-5 py-3.5 text-sm text-forest-900 print:hidden">
                      <CheckCircle2 className="h-4 w-4 text-forest-700 shrink-0" />
                      <span>Enrollment details saved locally on this device for staff verification.</span>
                    </div>
                  )}

                  {/* Receipt Actions */}
                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 print:hidden">
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 py-3.5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Confirmation on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn-secondary flex-1 sm:flex-none py-3.5"
                    >
                      <Printer className="h-4 w-4" />
                      <span>Print / Save Receipt</span>
                    </button>
                    <button
                      type="button"
                      onClick={startFresh}
                      className="btn-secondary flex-1 sm:flex-none py-3.5"
                    >
                      New Enrollment
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Sidebar (hidden on Receipt & Print) */}
          {step !== "receipt" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="lg:col-span-5 space-y-5 print:hidden"
            >
              {/* Live Summary */}
              <div className="bento-card p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-ink/[0.08] pb-4 gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {isPayMode ? "Payment Summary" : "Admission Summary"}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium text-ink">
                      {isPayMode ? form.paymentPurpose : "2026–27 Session Inquiry"}
                    </h3>
                  </div>
                  {isPayMode && (
                    <div className="text-right shrink-0">
                      <p className="font-display text-2xl font-semibold text-forest-800 tabular-nums">
                        {numericAmount > 0 ? formatINR(numericAmount) : "—"}
                      </p>
                      <p className="text-[11px] text-ink-muted">
                        {numericAmount > 0 ? "Custom amount" : "Enter amount"}
                      </p>
                    </div>
                  )}
                </div>
                <div className="rounded-xl bg-canvas-muted/70 px-4 py-3 text-xs text-ink-secondary space-y-1.5">
                  <p className="flex justify-between">
                    <span>Reference ID</span>
                    <span className="font-mono font-medium text-ink">{enrollmentId}</span>
                  </p>
                  {form.studentClass && (
                    <p className="flex justify-between">
                      <span>Class &amp; Board</span>
                      <span className="font-medium text-ink">
                        {form.studentClass} · {form.board}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Campus Map */}
              <div className="bento-card overflow-hidden">
                <div className="relative h-60 w-full bg-forest-50">
                  <iframe
                    src={BRAND.mapsEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Learners Point Coaching Centre Campus Map"
                    className="block h-full w-full"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" />
                    <div>
                      <h3 className="font-display text-lg font-medium text-ink">
                        Visit Our Campus
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-secondary leading-relaxed">
                        {BRAND.address}
                      </p>
                    </div>
                  </div>
                  <a
                    href={BRAND.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-900"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Quick Help */}
              <div className="rounded-3xl bg-forest-950 p-6 text-canvas">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass-300">
                  Quick Assistance
                </p>
                <p className="mt-2 font-display text-xl font-medium">
                  Questions before paying?
                </p>
                <p className="mt-1.5 text-xs text-canvas/70 leading-relaxed">
                  Call or WhatsApp our Lucknow desk to confirm exact subject fees, demo sessions, or sibling discounts.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href={BRAND.phonePrimaryHref}
                    className="font-semibold text-brass-300 hover:text-brass-100 tabular-nums"
                  >
                    {BRAND.phonePrimary}
                  </a>
                  <span className="text-canvas/30">·</span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-canvas/80 hover:text-canvas"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default EnrollPage;
