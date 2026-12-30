import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  ShieldCheck,
  Users,
  Phone,
  Star,
  IndianRupee,
} from "lucide-react";
import {
  BRAND,
  HERO_STATS,
  MARQUEE_ITEMS,
  GOOGLE_REVIEWS_META,
} from "../../data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Hero = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true
  );

  // Mount only ONE <video> element (desktop or mobile) to halve decode & bandwidth cost
  useEffect(() => {
    const mq = window.matchMedia?.("(min-width: 768px)");
    if (!mq) return;
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Pause video when scrolled off-screen or when reduced motion is requested
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const motionMq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let inView = true;

    const syncPlayback = () => {
      if (motionMq?.matches || !inView || document.hidden) {
        video.pause();
      } else {
        video.play?.().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    motionMq?.addEventListener?.("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();

    return () => {
      observer.disconnect();
      motionMq?.removeEventListener?.("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [isDesktop]);

  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(125deg,#E2E1EE_0%,#ECEAF3_46%,#F7F2F5_100%)] dark:bg-[linear-gradient(125deg,#09090B_0%,#0E0D14_48%,#161124_100%)]"
    >
      {/* Subtle warm diagonal sunbeam (pure radial-gradient — zero GPU blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[28%] h-[460px] w-[660px] -rotate-12 bg-[radial-gradient(ellipse_at_center,rgba(255,246,236,0.8)_0%,rgba(248,239,245,0.35)_45%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.22)_0%,rgba(230,194,122,0.08)_45%,transparent_72%)]"
      />

      {/* Full-bleed hardware-accelerated hero container */}
      <div className="relative min-h-[min(92vh,790px)] md:min-h-[min(96svh,760px)] flex flex-col justify-between pt-[4.85rem] md:pt-28">
        {/* Desktop seamlessly blended right-side kinetic video (>= 768px) */}
        {isDesktop && (
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-[62%] lg:w-[58%] overflow-hidden"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 12%, black 26%, black 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 12%, black 26%, black 100%)",
            }}
          >
            <div
              className="h-full w-full"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 12%, black 92%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 12%, black 92%, transparent 100%)",
              }}
            >
              <video
                ref={videoRef}
                src="/hero-kinetic.mp4"
                poster="/hero-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="h-full w-full object-cover object-center transition-[filter] duration-300 dark:brightness-[0.46] dark:contrast-[1.18] dark:saturate-[1.22]"
              />
            </div>
          </div>
        )}

        {/* ========================================================
            MOBILE-ONLY FULL-BLEED KINETIC VIDEO BACKGROUND (< 768px)
            ======================================================== */}
        {!isDesktop && (
          <div
            aria-hidden="true"
            className="md:hidden pointer-events-none absolute inset-0 overflow-hidden"
          >
            <video
              ref={videoRef}
              src="/hero-kinetic.mp4"
              poster="/hero-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="h-full w-full object-cover object-center opacity-90 transition-[filter] duration-300 dark:brightness-[0.44] dark:contrast-[1.18] dark:saturate-[1.22]"
            />
            {/* Airy translucent wash so headline & CTAs stay crisp while video shines through */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(236,234,243,0.68)_0%,rgba(244,239,246,0.34)_50%,rgba(236,234,243,0.58)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.72)_0%,rgba(14,13,20,0.38)_50%,rgba(9,9,11,0.8)_100%)]" />
          </div>
        )}

        {/* ========================================================
            MOBILE-ONLY HERO CONTENT (< 768px)
            ======================================================== */}
        <div className="md:hidden relative z-10 flex flex-1 flex-col justify-between gap-6 px-5 sm:px-7 pt-5 pb-[6.25rem]">
          {/* Eyebrow row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/90 dark:border-white/12 bg-white/92 dark:bg-[#121216]/90 px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-forest-800 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-forest-500 animate-pulse" />
              Admissions 2026–27
            </span>
            <a
              href={BRAND.googleReviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/90 dark:border-white/12 bg-white/92 dark:bg-[#121216]/90 px-3 py-1.5 font-mono text-[11px] sm:text-[11.5px] font-medium text-ink-muted shadow-sm"
            >
              <Star className="h-3.5 w-3.5 fill-brass-400 text-brass-400" />
              <span className="tabular-nums text-ink font-semibold">
                {GOOGLE_REVIEWS_META.overallRating}
              </span>
              <span className="tabular-nums">({GOOGLE_REVIEWS_META.totalReviews})</span>
            </a>
          </motion.div>

          {/* Bold Scaled Editorial Headline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto"
          >
            <h1 className="font-display text-[2.75rem] sm:text-[3.55rem] leading-[1.03] tracking-[-0.03em] text-ink font-medium">
              Where young minds build{" "}
              <span className="italic font-normal text-forest-700">
                lasting confidence.
              </span>
            </h1>
            <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.56] text-ink/85 font-medium">
              Expert-led <span className="font-semibold text-ink">CBSE &amp; CISCE coaching</span> for Classes 1–12, with personalized attention, focused learning, and mentorship that brings out every student&apos;s potential.
            </p>
          </motion.div>

          {/* Scaled Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5"
          >
            <Link
              to="/enroll"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 dark:bg-[#6D4AFF] px-7 py-4 sm:py-[1.1rem] text-[16px] sm:text-[17px] font-semibold text-[#FAF8F4] shadow-editorial-lg transition-all active:scale-[0.99]"
            >
              <span>Enroll for 2026–27</span>
              <ArrowUpRight className="h-[18px] w-[18px] text-brass-300" />
            </Link>

            <div className="mx-auto flex w-fit items-center justify-center gap-4 sm:gap-5 rounded-full border border-white/90 dark:border-white/12 bg-white/92 dark:bg-[#121216]/90 px-5 py-2 text-[13.5px] sm:text-[14.5px] font-medium text-ink-secondary shadow-sm">
              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center gap-1.5 underline decoration-ink/25 underline-offset-4 active:text-ink"
              >
                <span>Programs</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <span className="h-3.5 w-px bg-ink/15" aria-hidden="true" />
              <Link
                to="/enroll?mode=pay"
                className="inline-flex items-center gap-1 font-semibold text-brass-600 dark:text-brass-300 active:text-brass-500"
              >
                <IndianRupee className="h-3.5 w-3.5" />
                <span>Pay fees</span>
              </Link>
              <span className="h-3.5 w-px bg-ink/15" aria-hidden="true" />
              <a
                href={BRAND.phonePrimaryHref}
                className="inline-flex items-center gap-1.5 text-forest-800 active:text-forest-950"
              >
                <Phone className="h-3.5 w-3.5" />
                <span className="tabular-nums">Call</span>
              </a>
            </div>
          </motion.div>

          {/* Scaled Frosted Stats Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-4 gap-2 rounded-3xl border border-white/90 dark:border-white/10 bg-white/92 dark:bg-[#121216]/90 px-2.5 sm:px-4 py-4 sm:py-5 text-center shadow-editorial"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[1.35rem] sm:text-[1.85rem] font-medium leading-none text-ink tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.08em] text-ink-muted leading-tight">
                  {stat.note}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ========================================================
            DESKTOP / TABLET HERO CONTENT (>= 768px)
            ======================================================== */}
        <div className="hidden md:flex editorial-container relative z-10 flex-1 flex-col justify-between pb-7 lg:pb-8">
          <div className="my-auto max-w-2xl space-y-5 lg:space-y-6 py-4 lg:py-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-forest-700/15 dark:border-white/12 bg-white/85 dark:bg-[#121216]/90 px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-forest-800 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-forest-500 animate-pulse" />
                Admissions Open · 2026–27
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-brass-600" />
                {BRAND.shortAddress}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="font-display text-6xl lg:text-[4.6rem] leading-[1.03] tracking-[-0.03em] text-ink font-medium"
            >
              Where young minds build{" "}
              <span className="italic font-normal text-forest-700">
                lasting confidence.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="max-w-lg text-lg leading-relaxed text-ink-secondary"
            >
              Personalized <strong className="font-semibold text-ink">CBSE &amp; CISCE (ICSE/ISC) coaching</strong> for Classes 1–12 in Lucknow. Thoughtfully small batches, weekly board-pattern tests, and dedicated mentors who know every student by name.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link to="/enroll" className="btn-primary group px-7 py-3.5 shadow-editorial-lg">
                <span>Enroll for 2026–27</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button
                type="button"
                onClick={scrollToServices}
                className="btn-secondary bg-white/85 px-7 py-3.5"
              >
                <span>Explore Programs</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Subtle reassurance line */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-ink-secondary"
            >
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-brass-400 text-brass-400" />
                {GOOGLE_REVIEWS_META.overallRating} Rating ({GOOGLE_REVIEWS_META.totalReviews} Google Reviews)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-forest-700" />
                Trusted since 2010
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-forest-700" />
                Small-batch tables
              </span>
            </motion.div>
          </div>

          {/* Crisp Glass Stats Strip anchored cleanly along bottom (clears bottom-right chat pill) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-4 divide-x divide-ink/[0.08] rounded-3xl border border-white/90 dark:border-white/10 bg-white/92 dark:bg-[#121216]/90 shadow-editorial lg:max-w-[calc(100%-13rem)]"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="px-7 py-5 lg:px-8 lg:py-6">
                <p className="font-display text-3xl lg:text-[2.25rem] font-medium tracking-tight text-forest-900 tabular-nums leading-none">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  {stat.note}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Band */}
      <div className="relative z-10 border-y border-ink/[0.08] bg-canvas-muted py-3 md:py-4 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span className="font-mono text-[10.5px] md:text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-brass-500/80" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
