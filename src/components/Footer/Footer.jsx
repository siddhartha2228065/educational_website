import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  ArrowUpRight,
  Check,
  Calendar,
  Instagram,
  Youtube,
  MessageCircle,
  Send,
  ChevronDown,
} from "lucide-react";
import logo from "../../assets/hero1.jpg";
import { BRAND, PROGRAM_TABS, UPCOMING_EVENTS } from "../../data/siteData";

const Footer = () => {
  const [activeTab, setActiveTab] = useState("programs");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (key) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-forest-950 text-canvas overflow-hidden">
      {/* Subtle architectural glow (pure radial-gradient — zero GPU blur pass) */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[440px] w-[440px] bg-[radial-gradient(circle,rgba(15,76,58,0.32)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute bottom-0 left-[-8%] h-[340px] w-[340px] bg-[radial-gradient(circle,rgba(200,150,62,0.12)_0%,transparent_70%)]" />

      <div className="editorial-container relative z-10 pt-10 pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:pt-20 md:pb-10">
        {/* Top CTA Band */}
        <div className="mb-8 md:mb-16 flex flex-col gap-4 md:gap-8 rounded-2xl md:rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12 backdrop-blur-sm">
          <div className="max-w-xl">
            <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-brass-300">
              Admissions Open · 2026–27
            </span>
            <h2 className="mt-2 md:mt-3 font-display text-2xl sm:text-4xl font-medium tracking-tight text-canvas">
              Ready to give your child a{" "}
              <span className="italic text-brass-300">calmer, stronger</span> start?
            </h2>
            <p className="hidden md:block mt-3 text-sm sm:text-base text-canvas/70 leading-relaxed">
              Visit our Saryu Enclave, Awadh Vihar Yojna campus to meet the faculty, tour the classrooms, and reserve a seat in our upcoming small batch.
            </p>
          </div>
          <div className="grid grid-cols-2 md:flex md:flex-wrap items-center gap-2.5 md:gap-3">
            <Link to="/enroll" className="btn-brass py-2.5 md:py-3 px-4 md:px-6 text-xs md:text-sm">
              <span>Enroll Today</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 md:px-6 py-2.5 md:py-3 text-xs md:text-sm font-semibold text-canvas transition-all duration-300 hover:border-white/40 hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
              <span className="hidden md:inline"> Us</span>
            </a>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 gap-6 md:gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4 md:space-y-6">
            <div className="flex items-center gap-3 md:gap-3.5">
              <div className="h-10 w-10 md:h-12 md:w-12 overflow-hidden rounded-full border border-white/15 bg-white keep-light">
                <img src={logo} alt="Learners Point" className="h-full w-full object-cover scale-110" />
              </div>
              <div>
                <p className="font-display text-xl md:text-2xl font-medium text-canvas leading-tight">
                  {BRAND.name}
                </p>
                <p className="font-mono text-[9.5px] md:text-[10px] uppercase tracking-[0.2em] text-brass-300">
                  {BRAND.tagline}
                </p>
              </div>
            </div>

            <p className="hidden md:block text-sm text-canvas/70 leading-relaxed max-w-sm">
              At Learners Point, education is a thoughtful partnership between mentor, student, and family—nurturing curiosity, clarity, and academic confidence in a supportive Lucknow classroom.
            </p>

            <div className="space-y-2 md:space-y-3 text-xs md:text-sm text-canvas/75">
              <a
                href={BRAND.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-brass-300"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" />
                <span>{BRAND.address}</span>
              </a>
              <a
                href={BRAND.phonePrimaryHref}
                className="flex items-center gap-3 transition-colors hover:text-brass-300"
              >
                <Phone className="h-4 w-4 shrink-0 text-brass-400" />
                <span className="tabular-nums">{BRAND.phonePrimary}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 transition-colors hover:text-brass-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-brass-400" />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </div>

          {/* Programs Tabs Column */}
          <div className="lg:col-span-3 border-t border-white/10 pt-4 md:border-0 md:pt-0 space-y-3 md:space-y-5">
            <button
              type="button"
              onClick={() => toggleSection("offerings")}
              aria-expanded={openSection === "offerings"}
              className="flex w-full items-center justify-between text-left md:pointer-events-none"
            >
              <h3 className="font-display text-lg font-medium text-canvas">Explore Offerings</h3>
              <ChevronDown
                className={`h-4 w-4 text-brass-300 transition-transform duration-200 md:hidden ${
                  openSection === "offerings" ? "rotate-180" : ""
                }`}
              />
            </button>
            <div className={`${openSection === "offerings" ? "block" : "hidden"} md:block space-y-5`}>
              <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
                {Object.keys(PROGRAM_TABS).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-all ${
                      activeTab === tab
                        ? "bg-brass-400 text-forest-950"
                        : "text-canvas/65 hover:text-canvas"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.ul
                  key={activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2.5 text-sm text-canvas/70"
                >
                  {PROGRAM_TABS[activeTab].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 rounded-full bg-brass-400 shrink-0" />
                      <Link
                        to="/enroll"
                        className="transition-colors hover:text-canvas"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>

          {/* Academic Calendar / Events */}
          <div className="lg:col-span-3 border-t border-white/10 pt-4 md:border-0 md:pt-0 space-y-3 md:space-y-5">
            <button
              type="button"
              onClick={() => toggleSection("calendar")}
              aria-expanded={openSection === "calendar"}
              className="flex w-full items-center justify-between text-left md:pointer-events-none"
            >
              <h3 className="font-display text-lg font-medium text-canvas">Academic Calendar</h3>
              <ChevronDown
                className={`h-4 w-4 text-brass-300 transition-transform duration-200 md:hidden ${
                  openSection === "calendar" ? "rotate-180" : ""
                }`}
              />
            </button>
            <div className={`${openSection === "calendar" ? "block" : "hidden"} md:block space-y-3`}>
              {UPCOMING_EVENTS.map((event) => (
                <div
                  key={event.title}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors hover:border-brass-400/30"
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-brass-300">
                    <Calendar className="h-3 w-3" />
                    <span>{event.date}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-canvas">{event.title}</p>
                  <p className="mt-0.5 text-xs text-canvas/60">{event.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter & Quick Portal */}
          <div className="lg:col-span-2 border-t border-white/10 pt-4 md:border-0 md:pt-0 space-y-3.5 md:space-y-5">
            <h3 className="font-display text-lg font-medium text-canvas">Stay Updated</h3>
            <p className="hidden md:block text-xs leading-relaxed text-canvas/65">
              Receive batch announcements, exam tips, and parent review schedules.
            </p>
            <form onSubmit={handleSubscribe} className="flex md:flex-col gap-2 md:gap-2.5">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 md:w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-canvas placeholder:text-canvas/40 focus:border-brass-400 focus:outline-none focus:ring-1 focus:ring-brass-400"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 md:w-full items-center justify-center gap-1.5 md:gap-2 rounded-xl bg-forest-500/80 px-4 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-forest-500"
              >
                {subscribed ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Subscribe</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-1 md:pt-2 space-y-2 text-xs text-canvas/65">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-canvas/45">
                Quick Links
              </p>
              <div className="grid grid-cols-2 md:flex md:flex-col gap-x-4 gap-y-1.5">
                <Link to="/materials" className="hover:text-brass-300 transition-colors">
                  Study Materials
                </Link>
                <Link to="/achievers" className="hover:text-brass-300 transition-colors">
                  Hall of Achievers
                </Link>
                <Link to="/enroll" className="hover:text-brass-300 transition-colors">
                  Admissions &amp; Fees
                </Link>
                <Link to="/contact" className="hover:text-brass-300 transition-colors">
                  Contact Campus
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 md:mt-16 flex flex-col gap-4 md:gap-6 border-t border-white/10 pt-6 md:pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {[
              { icon: MessageCircle, href: BRAND.whatsappHref, label: "WhatsApp" },
              { icon: Instagram, href: "https://www.instagram.com", label: "Instagram" },
              { icon: Youtube, href: "https://www.youtube.com", label: "YouTube" },
            ].map((social) => {
              const SocialIcon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-canvas/75 transition-all hover:border-brass-400/50 hover:text-brass-300 hover:-translate-y-0.5"
                >
                  <SocialIcon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <p className="text-xs text-canvas/55 text-center sm:text-left">
            © {new Date().getFullYear()} {BRAND.fullName}, Lucknow. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-canvas/80 transition-all hover:border-brass-400/50 hover:text-brass-300"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Subscribe Toast */}
      <AnimatePresence>
        {subscribed && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-brass-400/40 bg-forest-950 px-5 py-3 text-sm font-medium text-canvas shadow-editorial-lg whitespace-nowrap"
          >
            <Check className="h-4 w-4 text-brass-400" />
            <span>You&apos;re subscribed to Learners Point updates.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
