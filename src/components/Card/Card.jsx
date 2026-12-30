import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  BookOpen,
  ClipboardList,
  Quote,
  Star,
  TrendingUp,
} from "lucide-react";
import {
  BRAND,
  PILLARS,
  PROGRESS_METRICS,
  TESTIMONIALS,
  GOOGLE_REVIEWS_META,
} from "../../data/siteData";

const GoogleIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.29V6.6H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4.01-3.11Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4.01 3.11c.94-2.84 3.59-4.95 6.71-4.95Z"
    />
  </svg>
);

const RESOURCE_ICONS = [BookOpen, ClipboardList, FileText];

const CardSection = () => {
  const [tutors, batches, tracking, materials] = PILLARS;

  return (
    <section
      id="about"
      className="relative py-10 sm:py-28 bg-canvas-muted/65 border-y border-ink/[0.06]"
    >
      <div className="editorial-container">
        {/* Heading + CTA Bridge */}
        <div className="flex flex-col gap-3 sm:gap-6 lg:flex-row lg:items-end lg:justify-between mb-6 sm:mb-14">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <span className="h-px w-6 bg-brass-500" />
              Why Learners Point
            </span>
            <h2 className="mt-2.5 sm:mt-4 font-display text-[1.75rem] sm:text-5xl font-medium tracking-[-0.02em] text-ink leading-[1.08]">
              Where Dreams Find{" "}
              <span className="italic font-normal text-forest-700">Direction</span>{" "}
              and Futures{" "}
              <span className="italic font-normal text-forest-700">Take Shape</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2 sm:gap-3 max-w-sm">
            <p className="hidden sm:block text-sm sm:text-base text-ink-secondary lg:text-right leading-relaxed">
              Four commitments we practice at every table—so students grow confident, and parents always know where things stand.
            </p>
            <div className="flex w-full items-center justify-between lg:justify-end gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted lg:hidden">
                Swipe 4 pillars →
              </span>
              <Link
                to="/enroll"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest-700 hover:text-forest-900 transition-colors"
              >
                <span>Book a demo</span>
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid (horizontal side-scroll on mobile) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-5 px-5 pb-2 no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-12 lg:gap-6">
          {/* 01 · Expert Tutors (col-span-7) */}
          <article
            className="w-[86%] shrink-0 snap-start lg:w-auto lg:col-span-7 group bento-card flex flex-col overflow-hidden hover:shadow-editorial-lg"
          >
            <div className="relative flex-1 min-h-[11rem] sm:min-h-[18rem] lg:flex-none lg:h-72 overflow-hidden bg-forest-950">
              <img
                src={tutors.image}
                alt="Learners Point Coaching Centre faculty with students"
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover ${tutors.imagePosition} transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-forest-950/15 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <span className="rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-forest-900 shadow-sm backdrop-blur-sm">
                  {tutors.code} · {tutors.subtitle}
                </span>
                <div className="rounded-xl bg-forest-950/85 px-3.5 py-2 text-right backdrop-blur-sm border border-white/10">
                  <p className="font-display text-lg font-medium text-brass-300 leading-none">
                    {tutors.metric}
                  </p>
                  <p className="mt-0.5 text-[10px] text-canvas/80">{tutors.metricLabel}</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-8 flex flex-col lg:flex-1 gap-3 sm:gap-5">
              <div>
                <h3 className="font-display text-xl sm:text-3xl font-medium text-ink">
                  {tutors.title}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-[13px] sm:text-[15px] leading-relaxed text-ink-secondary line-clamp-3 lg:line-clamp-none">
                  {tutors.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2 lg:mt-auto border-t border-ink/[0.07]">
                {tutors.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-forest-50 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium text-forest-800"
                  >
                    <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-forest-700" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* 02 · Small Batches (col-span-5) */}
          <article
            className="w-[86%] shrink-0 snap-start lg:w-auto lg:col-span-5 group bento-card flex flex-col overflow-hidden hover:shadow-editorial-lg"
          >
            <div className="relative flex-1 min-h-[11rem] sm:min-h-[18rem] lg:flex-none lg:h-72 overflow-hidden bg-canvas-muted">
              <img
                src={batches.image}
                alt="Small focused batch table at Learners Point Lucknow"
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover ${batches.imagePosition} transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <span className="rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-forest-900 shadow-sm backdrop-blur-sm">
                  {batches.code} · {batches.subtitle}
                </span>
                <div className="rounded-xl bg-forest-950/85 px-3.5 py-2 text-right backdrop-blur-sm border border-white/10">
                  <p className="font-display text-lg font-medium text-brass-300 leading-none">
                    {batches.metric}
                  </p>
                  <p className="mt-0.5 text-[10px] text-canvas/80">{batches.metricLabel}</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-8 flex flex-col lg:flex-1 gap-3 sm:gap-5">
              <div>
                <h3 className="font-display text-xl sm:text-3xl font-medium text-ink">
                  {batches.title}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-[13px] sm:text-[15px] leading-relaxed text-ink-secondary line-clamp-3 lg:line-clamp-none">
                  {batches.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2 lg:mt-auto border-t border-ink/[0.07]">
                {batches.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-forest-50 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium text-forest-800"
                  >
                    <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-forest-700" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* 03 · Progress Tracking — Live Sample Scorecard UI (col-span-5) */}
          <article
            className="w-[86%] shrink-0 snap-start lg:w-auto lg:col-span-5 bento-card p-4 sm:p-8 flex flex-col justify-between bg-forest-950 text-canvas border-forest-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass-300">
                  {tracking.code} · {tracking.subtitle}
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-canvas/80">
                  {tracking.metric}
                </span>
              </div>

              <h3 className="mt-3 sm:mt-4 font-display text-xl sm:text-3xl font-medium text-canvas">
                {tracking.title}
              </h3>
              <p className="mt-1.5 sm:mt-2.5 text-[13px] sm:text-sm leading-relaxed text-canvas/75 line-clamp-2 lg:line-clamp-none">
                {tracking.description}
              </p>

              {/* Sample Parent Report Card UI */}
              <div className="mt-4 sm:mt-6 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 sm:p-5 backdrop-blur-sm space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-brass-300">
                      Sample Weekly Report
                    </p>
                    <p className="text-sm font-semibold text-canvas mt-0.5">
                      Parent Progress Snapshot
                    </p>
                  </div>
                  <span className="rounded-full bg-forest-500/25 px-2.5 py-1 font-mono text-[10px] font-medium text-forest-200">
                    Steady Rise
                  </span>
                </div>

                <div className="space-y-3.5">
                  {tracking.sampleReport.map((row, idx) => (
                    <div key={row.subject}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-medium text-canvas/90">{row.subject}</span>
                        <span className="font-mono tabular-nums text-canvas">
                          {row.score}%{" "}
                          <span className="text-brass-300 ml-1">{row.delta}</span>
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${row.score}%` }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.85,
                            delay: idx * 0.1,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-forest-500 to-brass-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10">
              {tracking.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs text-canvas/85"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-brass-300" />
                  {item}
                </span>
              ))}
            </div>
          </article>

          {/* 04 · Study Materials — Layered Resource Pack Showcase (col-span-7) */}
          <article
            className="w-[86%] shrink-0 snap-start lg:w-auto lg:col-span-7 bento-card p-4 sm:p-8 flex flex-col justify-between bg-white hover:shadow-editorial-lg"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest-700">
                  {materials.code} · {materials.subtitle}
                </span>
                <span className="rounded-full bg-brass-100 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-brass-600">
                  {materials.metric} {materials.metricLabel}
                </span>
              </div>

              <h3 className="mt-3 sm:mt-4 font-display text-xl sm:text-3xl font-medium text-ink">
                {materials.title}
              </h3>
              <p className="mt-1.5 sm:mt-2.5 max-w-2xl text-[13px] sm:text-[15px] leading-relaxed text-ink-secondary line-clamp-2 lg:line-clamp-none">
                {materials.description}
              </p>

              {/* Editorial Resource Cards */}
              <div className="mt-4 sm:mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4">
                {materials.resources.map((res, idx) => {
                  const ResIcon = RESOURCE_ICONS[idx] || FileText;
                  return (
                    <div
                      key={res.title}
                      className="flex sm:block items-center gap-3 rounded-xl sm:rounded-2xl border border-ink/[0.08] bg-canvas/80 p-3 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest-700/25 hover:bg-white hover:shadow-editorial"
                    >
                      <div className="flex items-center justify-between gap-2 sm:mb-4 shrink-0">
                        <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-forest-100/80 text-forest-700">
                          <ResIcon className="h-4 w-4" />
                        </div>
                        <span className="hidden sm:inline font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-muted">
                          {res.tag}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-[15px] sm:text-lg font-medium text-ink leading-snug">
                          {res.title}
                        </h4>
                        <p className="mt-0.5 sm:mt-1.5 text-[11px] sm:text-xs text-ink-muted leading-relaxed">
                          {res.meta}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 sm:mt-7 flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t border-ink/[0.07]">
              {materials.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-forest-50 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium text-forest-800"
                >
                  <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-forest-700" />
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>

        {/* Semester Progress Trajectory Band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-7 sm:mt-12 rounded-3xl border border-ink/[0.08] bg-white p-4 sm:p-9 shadow-editorial"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            <div className="lg:col-span-4 space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="eyebrow">Typical Trajectory</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-forest-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-forest-700">
                  <TrendingUp className="h-3 w-3" />
                  +19 pts
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-3xl font-medium text-ink leading-tight">
                Steady semester growth, month by month
              </h3>
              <p className="hidden sm:block text-sm text-ink-secondary leading-relaxed">
                Illustrative batch progression from January to June showing how weekly tests steadily lift both average scores and classroom engagement.
              </p>
              <div className="flex items-center gap-5 pt-0.5 sm:pt-2 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-forest-700" />
                  Average Score
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brass-500" />
                  Engagement
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-6 gap-1.5 sm:gap-4 items-end">
              {PROGRESS_METRICS.map((row, i) => (
                <div key={row.month} className="flex flex-col items-center gap-1.5 sm:gap-2.5">
                  <span className="font-mono text-[10px] sm:text-xs font-semibold text-ink tabular-nums">
                    {row.score}%
                  </span>
                  <div className="flex h-24 sm:h-36 w-full max-w-[4.25rem] items-end justify-center gap-1 sm:gap-1.5 rounded-xl sm:rounded-2xl bg-canvas/80 px-1 sm:px-2 pb-1.5 sm:pb-2 pt-2 sm:pt-3 border border-ink/[0.05]">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${row.score}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.8,
                        delay: i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-2 sm:w-3.5 rounded-full bg-forest-700"
                      title={`${row.month} Score: ${row.score}%`}
                    />
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${row.engagement}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.8,
                        delay: i * 0.08 + 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-2 sm:w-3.5 rounded-full bg-brass-500"
                      title={`${row.month} Engagement: ${row.engagement}%`}
                    />
                  </div>
                  <span className="font-mono text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.1em] text-ink-muted">
                    {row.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Google Reviews Band */}
        <div className="mt-8 pt-7 sm:mt-14 sm:pt-12 border-t border-ink/[0.08]">
          <div className="flex flex-col gap-3 sm:gap-5 sm:flex-row sm:items-end sm:justify-between mb-5 sm:mb-8">
            <div className="space-y-2 sm:space-y-2.5">
              <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-ink/[0.08] bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-editorial">
                <GoogleIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="font-mono text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink">
                  Google Reviews
                </span>
                {GOOGLE_REVIEWS_META.overallRating && (
                  <>
                    <span className="h-3 w-px bg-ink/15" />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink tabular-nums">
                      <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-brass-400 text-brass-400" />
                      {GOOGLE_REVIEWS_META.overallRating}
                      {GOOGLE_REVIEWS_META.totalReviews
                        ? ` (${GOOGLE_REVIEWS_META.totalReviews})`
                        : ""}
                    </span>
                  </>
                )}
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-medium text-ink leading-tight">
                Words from parents &amp; <span className="italic font-normal text-forest-700">students.</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
              <a
                href={BRAND.googleReviewsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-2 sm:py-2.5 px-3 sm:px-5 text-[11.5px] sm:text-xs"
              >
                <GoogleIcon className="h-3.5 w-3.5" />
                <span>Read all</span>
                <span className="hidden sm:inline"> on Google</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND.googleReviewsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-2 sm:py-2.5 px-3 sm:px-5 text-[11.5px] sm:text-xs"
              >
                <Star className="h-3.5 w-3.5 fill-brass-300 text-brass-300" />
                <span>Write a review</span>
              </a>
            </div>
          </div>

          <div className="mb-2 flex items-center justify-between md:hidden">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Swipe reviews →
            </span>
            <span className="font-mono text-[10px] text-ink-muted tabular-nums">
              {TESTIMONIALS.length} verified
            </span>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-5 px-5 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-6 md:gap-5 no-scrollbar">
            {TESTIMONIALS.map((t, idx) => (
              <blockquote
                key={t.author}
                className={`w-[84%] shrink-0 snap-start md:w-auto ${
                  idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                } rounded-2xl sm:rounded-3xl border border-ink/[0.08] bg-white p-4 sm:p-7 shadow-editorial flex flex-col justify-between transition-all duration-300 hover:shadow-editorial-lg`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                    <div className="flex items-center gap-0.5" aria-label={`${t.rating || 5} out of 5 stars`}>
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-brass-400 text-brass-400"
                        />
                      ))}
                    </div>
                    <GoogleIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 opacity-85" />
                  </div>
                  <Quote className="hidden sm:block h-4 w-4 text-brass-500/70 mb-2" />
                  <p className="font-display text-[15px] sm:text-lg leading-relaxed text-ink line-clamp-5 md:line-clamp-none">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-4 sm:mt-6 flex items-center justify-between gap-3 border-t border-ink/[0.07] pt-3 sm:pt-4">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-ink truncate">{t.author}</p>
                    <p className="text-[11px] sm:text-xs text-ink-muted">{t.role}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[9px] sm:text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                    {t.date || "Family"}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardSection;
