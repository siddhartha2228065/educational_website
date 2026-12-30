import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  MessageCircle,
  Clock,
} from "lucide-react";
import { BRAND } from "../../data/siteData";

const Contact = () => {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (value, key) => {
    navigator.clipboard
      ?.writeText(value)
      .then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
      })
      .catch(() => {});
  };

  return (
    <section id="contact" className="relative py-10 sm:py-28 bg-canvas">
      <div className="editorial-container">
        {/* Heading */}
        <div className="flex flex-col gap-2.5 sm:gap-5 lg:flex-row lg:items-end lg:justify-between mb-4 sm:mb-14">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <span className="h-px w-6 bg-brass-500" />
              Get in Touch
            </span>
            <h2 className="mt-2 sm:mt-4 font-display text-[1.75rem] sm:text-5xl font-medium tracking-[-0.02em] text-ink leading-[1.1]">
              Visit our campus or{" "}
              <span className="italic font-normal text-forest-700">start a conversation.</span>
            </h2>
          </div>
          <p className="hidden sm:block max-w-md text-sm sm:text-base text-ink-secondary leading-relaxed">
            Have questions about batch timings, CBSE &amp; CISCE (ICSE/ISC) subjects, or admissions for 2026–27? Our team at Saryu Enclave, Awadh Vihar Yojna, Lucknow is glad to help.
          </p>
        </div>

        {/* Mobile-only Quick Action Strip */}
        <div className="mb-3.5 grid grid-cols-2 gap-2 md:hidden">
          <a href={BRAND.phonePrimaryHref} className="btn-primary py-2.5 text-xs">
            <Phone className="h-3.5 w-3.5" />
            <span>Call Desk</span>
          </a>
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary py-2.5 text-xs border-forest-700/20 text-forest-800"
          >
            <MessageCircle className="h-3.5 w-3.5 text-forest-700" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 lg:gap-7">
          {/* Left: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-5"
          >
            {/* Primary Info Card */}
            <div className="bento-card p-4 sm:p-8 space-y-4 sm:space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Admissions Desk
                  </p>
                  <div className="mt-1.5 flex flex-col gap-1">
                    <a
                      href={BRAND.phonePrimaryHref}
                      className="text-base font-semibold text-ink hover:text-forest-700 transition-colors tabular-nums"
                    >
                      {BRAND.phonePrimary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="h-px bg-ink/[0.08]" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Campus Location
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {BRAND.address}
                  </p>
                  <a
                    href={BRAND.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-900"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-ink/[0.08]" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Campus Hours
                  </p>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    Monday – Saturday
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Email Cards */}
            <div className="bento-card p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-brass-100 text-brass-600">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.15em] text-ink-muted">
                      Primary Email
                    </p>
                    <p className="truncate text-[13px] sm:text-sm font-semibold text-ink">
                      {BRAND.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BRAND.email, "primary")}
                  aria-label="Copy primary email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink/10 text-ink-secondary transition-colors hover:border-forest-700/30 hover:text-forest-700"
                >
                  {copiedKey === "primary" ? (
                    <Check className="h-4 w-4 text-forest-700" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="hidden sm:grid grid-cols-2 gap-2.5">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${BRAND.email}&su=Admission+Inquiry+-+Learners+Point`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary py-2.5 text-xs"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Us</span>
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary py-2.5 text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-forest-700" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Embedded Campus Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 bento-card flex flex-col overflow-hidden"
          >
            <div className="relative h-[190px] sm:h-[360px] lg:flex-1 lg:min-h-[380px] w-full bg-forest-50">
              <iframe
                src={BRAND.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Learners Point Coaching Centre Lucknow Map"
                className="block h-full w-full"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.08] bg-white px-6 py-4">
              <div>
                <p className="text-sm font-semibold text-ink">{BRAND.fullName}</p>
                <p className="text-xs text-ink-muted">{BRAND.shortAddress}</p>
              </div>
              <a
                href={BRAND.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-4 py-2 text-xs font-semibold text-forest-800 transition-colors hover:bg-forest-100"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
