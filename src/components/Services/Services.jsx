import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardCheck,
  BookOpenCheck,
  HelpCircle,
  HeartHandshake,
  UserCheck,
  GraduationCap,
  MonitorPlay,
  Presentation,
  Layers,
  Plus,
  Minus,
  ArrowUpRight,
} from "lucide-react";
import { PROGRAMS, FEATURED_COURSES, SMART_CLASS_FEATURES } from "../../data/siteData";

const SMART_ICON_MAP = {
  visual: MonitorPlay,
  interactive: Presentation,
  revision: Layers,
};

const ICON_MAP = {
  1: ClipboardCheck,
  2: BookOpenCheck,
  3: HelpCircle,
  4: HeartHandshake,
  5: UserCheck,
  6: GraduationCap,
};

const Services = () => {
  const [expandedId, setExpandedId] = useState(PROGRAMS[0].id);
  const stripRef = useRef(null);
  const cardRefs = useRef([]);
  const rafRef = useRef(null);

  const toggleCard = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Auto-open whichever card is slid into view on mobile (< 768px)
  const handleStripScroll = () => {
    if (window.innerWidth >= 768 || !stripRef.current) return;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const container = stripRef.current;
      if (!container) return;
      const centerX = container.getBoundingClientRect().left + container.clientWidth * 0.48;
      let closestId = null;
      let closestDist = Infinity;
      cardRefs.current.forEach((el, idx) => {
        if (!el || !PROGRAMS[idx]) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenter - centerX);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = PROGRAMS[idx].id;
        }
      });
      if (closestId !== null) {
        setExpandedId((prev) => (prev === closestId ? prev : closestId));
      }
    });
  };

  const scrollToCard = (idx) => {
    const el = cardRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      setExpandedId(PROGRAMS[idx].id);
    }
  };

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section id="services" className="relative py-10 sm:py-28 bg-canvas">
      <div className="editorial-container">
        {/* Section Heading */}
        <div className="flex flex-col gap-2.5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between mb-6 sm:mb-14">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <span className="h-px w-6 bg-brass-500" />
              Our Academic System
            </span>
            <h2 className="mt-2.5 sm:mt-4 font-display text-[1.75rem] sm:text-5xl font-medium tracking-[-0.02em] text-ink leading-[1.1]">
              Thoughtful teaching,{" "}
              <span className="italic font-normal text-forest-700">structured</span> for real results.
            </h2>
          </div>
          <p className="hidden sm:block max-w-md text-sm sm:text-base text-ink-secondary leading-relaxed">
            Every detail of our coaching—from weekly board-pattern tests to calm, small-group doubt clinics—is designed to build understanding that sticks.
          </p>
        </div>

        {/* Bento Grid of 6 Core Services */}
        <div className="mb-2.5 flex items-center justify-between md:hidden">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Swipe programs →
          </span>
          <span className="font-mono text-[10px] text-ink-muted tabular-nums">
            {PROGRAMS.length} pillars
          </span>
        </div>

        <motion.div
          ref={stripRef}
          onScroll={handleStripScroll}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-start md:items-stretch overflow-x-auto snap-x snap-mandatory scroll-px-5 gap-3 -mx-5 px-5 pb-1.5 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-5"
        >
          {PROGRAMS.map((program, idx) => {
            const Icon = ICON_MAP[program.id] || GraduationCap;
            const isExpanded = expandedId === program.id;
            const isHighlight = program.id === 1 || program.id === 6;

            return (
              <article
                key={program.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`${program.span} w-[88%] shrink-0 snap-center md:w-auto group bento-card flex flex-col justify-between p-4 sm:p-8 cursor-pointer ${
                  isHighlight
                    ? isExpanded
                      ? "bg-forest-950 text-canvas border-forest-900"
                      : "bg-forest-50/60 hover:border-forest-700/25"
                    : isExpanded
                    ? "border-forest-700/30 shadow-editorial-lg"
                    : "hover:border-forest-700/20 hover:shadow-editorial-lg"
                }`}
                onClick={() => toggleCard(program.id)}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300 ${
                          isHighlight && isExpanded
                            ? "bg-brass-400/20 text-brass-300"
                            : "bg-forest-100/80 text-forest-700 group-hover:bg-forest-700 group-hover:text-canvas"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                            isHighlight && isExpanded ? "text-brass-300" : "text-ink-muted"
                          }`}
                        >
                          {program.code} · {program.tag}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? "Collapse" : "Expand"} ${program.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCard(program.id);
                      }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isHighlight && isExpanded
                          ? "border-white/20 bg-white/10 text-canvas"
                          : "border-ink/10 bg-canvas text-ink-secondary group-hover:border-forest-700/30 group-hover:text-forest-700"
                      }`}
                    >
                      {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                  </div>

                  <h3
                    className={`mt-4 sm:mt-6 font-display text-xl sm:text-[1.65rem] font-medium tracking-tight ${
                      isHighlight && isExpanded ? "text-canvas" : "text-ink"
                    }`}
                  >
                    {program.title}
                  </h3>

                  <p
                    className={`mt-1.5 sm:mt-2.5 text-[13.5px] sm:text-[15px] leading-relaxed ${
                      isHighlight && isExpanded ? "text-canvas/75" : "text-ink-secondary"
                    }`}
                  >
                    {program.short}
                  </p>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="detail"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`mt-5 border-t pt-5 text-sm leading-relaxed ${
                            isHighlight
                              ? "border-white/15 text-canvas/80"
                              : "border-ink/10 text-ink-secondary"
                          }`}
                        >
                          {program.detail}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {program.id === 6 && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {["CBSE Class 1–12", "CISCE (ICSE/ISC) Class 1–12", "Board Mock Series"].map((pill) => (
                        <span
                          key={pill}
                          className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                            isExpanded
                              ? "border border-white/15 bg-white/10 text-brass-300"
                              : "border border-forest-700/15 bg-white text-forest-800"
                          }`}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/enroll"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                        isExpanded
                          ? "text-brass-300 hover:text-brass-100"
                          : "text-forest-700 hover:text-forest-900"
                      }`}
                    >
                      <span>View batch availability</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </article>
            );
          })}
        </motion.div>

        {/* Mobile slide progress dots */}
        <div className="mt-3 flex items-center justify-center gap-1.5 md:hidden" aria-label="Program slides">
          {PROGRAMS.map((program, idx) => {
            const active = expandedId === program.id;
            return (
              <button
                key={program.id}
                type="button"
                aria-label={`Show ${program.title}`}
                onClick={() => scrollToCard(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active ? "w-6 bg-forest-700" : "w-1.5 bg-ink/20"
                }`}
              />
            );
          })}
        </div>

        {/* Smart Class Featured Band */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-5 sm:mt-6 overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-forest-900 bg-forest-950 p-4 sm:p-10 lg:p-12 text-canvas shadow-editorial-lg"
        >
          {/* Subtle ambient glow (pure radial-gradient — zero GPU blur pass) */}
          <div className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 bg-[radial-gradient(circle,rgba(26,127,98,0.22)_0%,transparent_70%)]" />
          <div className="pointer-events-none absolute -bottom-28 left-8 h-64 w-64 bg-[radial-gradient(circle,rgba(200,150,62,0.16)_0%,transparent_70%)]" />

          <div className="relative z-10 grid grid-cols-1 gap-5 sm:gap-9 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-3 sm:space-y-5">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-brass-400/20 text-brass-300">
                  <MonitorPlay className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.18em] text-brass-300">
                  {SMART_CLASS_FEATURES.tag}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-medium tracking-tight text-canvas leading-[1.12]">
                {SMART_CLASS_FEATURES.title}{" "}
                <span className="italic font-normal text-brass-300">
                  {SMART_CLASS_FEATURES.headline}
                </span>
              </h3>

              <p className="text-[13px] sm:text-[15px] leading-relaxed text-canvas/75 line-clamp-3 sm:line-clamp-none">
                {SMART_CLASS_FEATURES.description}
              </p>

              <div className="hidden sm:flex flex-wrap gap-2 pt-1">
                {SMART_CLASS_FEATURES.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-canvas/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-1 sm:pt-2">
                <Link to="/enroll" className="btn-brass w-full sm:w-auto py-2.5 px-6 text-xs sm:text-sm">
                  <span>Book a Smart Class Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Photo + Feature Cards */}
            <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-forest-900 aspect-[16/9]">
                <img
                  src={SMART_CLASS_FEATURES.image}
                  alt={SMART_CLASS_FEATURES.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 sm:bottom-3.5 sm:left-4 rounded-full border border-white/15 bg-forest-950/75 px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-brass-300 backdrop-blur-md">
                  Real Classroom · Digital Smartboard
                </span>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 -mx-4 px-4 pb-0.5 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 sm:gap-3.5 no-scrollbar">
                {SMART_CLASS_FEATURES.highlights.map((item) => {
                  const SmartIcon = SMART_ICON_MAP[item.id] || MonitorPlay;
                  return (
                    <div
                      key={item.id}
                      className="w-[70%] shrink-0 snap-start sm:w-auto flex flex-col rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 sm:p-4 backdrop-blur-sm transition-all duration-300 hover:border-brass-400/35 hover:bg-white/[0.08]"
                    >
                      <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-forest-700/60 text-brass-300">
                        <SmartIcon className="h-4 w-4" />
                      </div>
                      <div className="mt-2.5 sm:mt-3.5">
                        <h4 className="font-display text-[15px] sm:text-base font-medium text-canvas leading-snug">
                          {item.title}
                        </h4>
                        <p className="mt-1 sm:mt-1.5 text-[11.5px] sm:text-xs leading-relaxed text-canvas/70">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Academic Wings Strip */}
        <div className="mt-8 pt-7 sm:mt-16 sm:pt-14 border-t border-ink/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-4 sm:mb-10">
            <div>
              <span className="eyebrow">Academic Wings</span>
              <h3 className="mt-1.5 sm:mt-2 font-display text-xl sm:text-3xl font-medium text-ink">
                Tailored coaching across every stage
              </h3>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted md:hidden">
                Swipe →
              </span>
              <Link
                to="/enroll"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest-700 hover:text-forest-900 transition-colors"
              >
                <span>Inquire about admissions</span>
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-5 px-5 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 no-scrollbar">
            {FEATURED_COURSES.map((wing, i) => (
              <motion.div
                key={wing.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="w-[82%] shrink-0 snap-start md:w-auto flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-ink/[0.08] bg-canvas-muted/60 p-4 sm:p-7 transition-all duration-300 hover:bg-white hover:shadow-editorial"
              >
                <div>
                  <span className="inline-block rounded-full bg-white px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-forest-800 border border-ink/[0.06]">
                    {wing.grades}
                  </span>
                  <h4 className="mt-4 font-display text-2xl font-medium text-ink">
                    {wing.title}
                  </h4>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                    {wing.description}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-ink/[0.07]">
                  {wing.subjects.map((sub) => (
                    <span
                      key={sub}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-ink-secondary border border-ink/[0.06]"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
