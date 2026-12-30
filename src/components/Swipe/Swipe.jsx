import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
  Play,
  Pause,
  Trophy,
  ArrowUpRight,
  Award,
  Camera,
} from "lucide-react";
import { GALLERY_IMAGES, ACHIEVERS_DATA } from "../../data/siteData";

const GALLERY_FILTERS = ["All", "Smart Class", "Classrooms", "Community", "Celebrations", "Faculty"];
const AUTO_INTERVAL_MS = 5200;

const Swipe = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);

  const visibleImages = useMemo(
    () =>
      activeFilter === "All"
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((img) => img.tag === activeFilter),
    [activeFilter]
  );

  const safeIndex = activeIndex < visibleImages.length ? activeIndex : 0;
  const activePhoto = visibleImages[safeIndex] || GALLERY_IMAGES[0];

  const selectPhoto = useCallback(
    (index) => {
      if (index === safeIndex) return;
      setDirection(index > safeIndex ? 1 : -1);
      setActiveIndex(index);
    },
    [safeIndex]
  );

  const nextImage = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % visibleImages.length);
  }, [visibleImages.length]);

  const prevImage = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length);
  }, [visibleImages.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || visibleImages.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta > 0) nextImage();
      else prevImage();
    }
  };

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (!isPlaying || isHovered || lightboxOpen || visibleImages.length <= 1) return;
    const timer = setInterval(nextImage, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, lightboxOpen, visibleImages.length, nextImage]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, nextImage, prevImage]);

  const sortedAchievers = [...ACHIEVERS_DATA].sort((a, b) => b.percentage - a.percentage);
  const topAchievers = sortedAchievers.slice(0, 3);
  const honourRoll = sortedAchievers.slice(3, 11);
  const ninetyPlusCount = ACHIEVERS_DATA.filter((s) => s.percentage >= 90).length;
  const highestScore = sortedAchievers[0]?.percentage || 0;
  const avgScore = (
    ACHIEVERS_DATA.reduce((sum, s) => sum + s.percentage, 0) / ACHIEVERS_DATA.length
  ).toFixed(1);

  const getInitials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <>
      {/* Campus Life — Framed Editorial Stage + Interactive Thumbnail Deck */}
      <section id="gallery" className="relative py-10 sm:py-20 bg-canvas overflow-hidden">
        <div className="editorial-container">
          {/* Header + Filter Bar */}
          <div className="flex flex-col gap-3.5 sm:gap-5 lg:flex-row lg:items-end lg:justify-between mb-5 sm:mb-8">
            <div className="max-w-lg">
              <span className="eyebrow">
                <Camera className="h-3.5 w-3.5 text-brass-600" />
                Campus Life · {GALLERY_IMAGES.length} Real Photos
              </span>
              <h2 className="mt-2 sm:mt-3 font-display text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.02em] text-ink leading-[1.08]">
                A Glimpse Inside Our{" "}
                <span className="italic font-normal text-forest-700">Classrooms</span>
              </h2>
            </div>

            <div className="flex flex-nowrap overflow-x-auto no-scrollbar max-w-full gap-1 rounded-full border border-ink/[0.08] bg-white p-1 shadow-editorial self-start lg:self-auto md:flex-wrap md:overflow-visible">
              {GALLERY_FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "text-canvas"
                        : "text-ink-secondary hover:bg-canvas-muted hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        className="absolute inset-0 rounded-full bg-forest-700"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Framed Monograph Showcase */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-ink/[0.09] bg-white p-3 sm:p-6 shadow-editorial-lg"
          >
            {/* Subtle warm corner glow (pure radial-gradient — zero GPU blur pass) */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 bg-[radial-gradient(circle,rgba(247,237,214,0.65)_0%,transparent_70%)]" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 lg:gap-6 items-stretch">
              {/* Left: Cinematic Featured Stage */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="lg:col-span-7 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-forest-950 h-[220px] sm:h-[370px] lg:h-[420px] group select-none"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.img
                    key={`${activeFilter}-${activePhoto.caption}`}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0, scale: 1.05, x: direction * 24 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, x: -direction * 24 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setLightboxOpen(true)}
                    className={`h-full w-full cursor-zoom-in object-cover ${activePhoto.objectPosition}`}
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/10 to-forest-950/20" />

                {/* Top Floating Glass Bar */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-forest-950/65 px-3 py-1.5 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-brass-300" />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-canvas">
                      {activePhoto.tag}
                    </span>
                    <span className="h-3 w-px bg-white/20" />
                    <span className="font-mono text-[10px] text-canvas/80 tabular-nums">
                      {String(safeIndex + 1).padStart(2, "0")} / {String(visibleImages.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {visibleImages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-forest-950/65 text-white backdrop-blur-md transition-colors hover:bg-forest-950"
                      >
                        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Open fullscreen image preview"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-forest-950/65 text-white backdrop-blur-md transition-colors hover:bg-forest-950"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Floating Prev/Next Controls */}
                {visibleImages.length > 1 && (
                  <div className="absolute inset-x-4 bottom-5 flex items-end justify-between gap-4">
                    <div className="max-w-md">
                      <p className="font-display text-xl sm:text-2xl font-medium text-white leading-snug drop-shadow-sm">
                        {activePhoto.caption}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={prevImage}
                        aria-label="Previous photo"
                        className="keep-light flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition-all hover:bg-white hover:text-forest-950"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={nextImage}
                        aria-label="Next photo"
                        className="keep-light flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition-all hover:bg-white hover:text-forest-950"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Animated Auto-Advance Progress Line */}
                {isPlaying && !isHovered && !lightboxOpen && visibleImages.length > 1 && (
                  <motion.div
                    key={`progress-${activeFilter}-${safeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }}
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-brass-300 via-brass-400 to-forest-200"
                  />
                )}
              </div>

              {/* Right: Editorial Details + Interactive Thumbnail Deck */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-3 sm:gap-5 py-0.5 sm:py-1">
                {/* Active Photo Story (compact on mobile, avoids duplicating stage caption) */}
                <div className="rounded-xl sm:rounded-2xl border border-ink/[0.07] bg-canvas/70 px-3.5 py-3 sm:p-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeFilter}-desc-${activePhoto.caption}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="hidden sm:flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-forest-700">
                          Featured Moment · {activePhoto.tag}
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                          #{String(safeIndex + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="hidden sm:block mt-2 font-display text-2xl font-medium text-ink leading-tight">
                        {activePhoto.caption}
                      </h3>
                      <p className="sm:mt-2 text-xs sm:text-sm leading-relaxed text-ink-secondary line-clamp-2 sm:line-clamp-none">
                        {activePhoto.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Compact Thumbnail Deck Grid */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="mb-2 sm:mb-2.5 flex items-center justify-between">
                    <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Browse Album ({visibleImages.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="text-xs font-semibold text-forest-700 hover:text-forest-900 transition-colors"
                    >
                      Fullscreen view
                    </button>
                  </div>

                  <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-0.5 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-5 sm:gap-2">
                    {visibleImages.map((photo, idx) => {
                      const selected = idx === safeIndex;
                      return (
                        <button
                          key={photo.caption}
                          type="button"
                          onClick={() => selectPhoto(idx)}
                          aria-label={`Show ${photo.caption}`}
                          aria-current={selected ? "true" : undefined}
                          className={`group relative w-14 shrink-0 sm:w-auto aspect-[4/3.6] overflow-hidden rounded-lg sm:rounded-xl border-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 ${
                            selected
                              ? "border-forest-700 ring-2 ring-brass-400/50 scale-[1.03] shadow-sm"
                              : "border-transparent opacity-60 hover:opacity-100 hover:scale-[1.02]"
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt=""
                            loading="lazy"
                            className={`h-full w-full object-cover ${photo.objectPosition}`}
                          />
                          {selected && (
                            <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-brass-400 ring-2 ring-white" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Subtle Footer Action Row */}
                  <div className="mt-3 sm:mt-5 flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-t border-ink/[0.08] pt-2.5 sm:pt-4">
                    <span className="text-xs text-ink-muted">
                      <span className="md:hidden">Swipe to browse · Tap photo to zoom</span>
                      <span className="hidden md:inline">Hover stage to pause · Click image to zoom</span>
                    </span>
                    <Link
                      to="/enroll"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-900 transition-colors"
                    >
                      <span>Visit campus</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Harmonized Editorial Hall of Achievers Preview */}
      <section className="relative py-10 sm:py-24 bg-canvas-muted/65 border-y border-ink/[0.06] overflow-hidden">
        <div className="editorial-container relative z-10">
          {/* Header Row */}
          <div className="flex flex-col gap-3.5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between mb-6 sm:mb-10">
            <div className="max-w-xl">
              <span className="eyebrow">
                <Trophy className="h-3.5 w-3.5 text-brass-600" />
                Hall of Achievers · Official Board Results
              </span>
              <h2 className="mt-2 sm:mt-3 font-display text-[1.75rem] sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-ink leading-[1.08]">
                Results earned with{" "}
                <span className="italic font-normal text-forest-700">discipline.</span>
              </h2>
            </div>

            <Link to="/achievers" className="btn-primary py-2.5 sm:py-3 text-xs sm:text-sm self-start lg:self-auto">
              <span>Explore All {ACHIEVERS_DATA.length} Achievers</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Compact Result Summary Strip */}
          <div className="mb-5 sm:mb-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-ink/[0.08] rounded-2xl sm:rounded-3xl border border-ink/[0.08] bg-white shadow-editorial">
            {[
              { label: "Verified Board Results", value: ACHIEVERS_DATA.length },
              { label: "Highest Board Score", value: `${highestScore}%` },
              { label: "Students Scoring 90%+", value: ninetyPlusCount },
              { label: "Cohort Average", value: `${avgScore}%` },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`px-4 py-3 sm:px-6 sm:py-5 ${i % 2 === 1 ? "border-l border-ink/[0.08] lg:border-l-0" : ""}`}
              >
                <p className="font-display text-xl sm:text-3xl font-medium text-forest-900 tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-ink-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Top 3 Editorial Podium Cards */}
          <div className="mb-2 flex items-center justify-between md:hidden">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Swipe top achievers →
            </span>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-5 px-5 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 no-scrollbar">
            {topAchievers.map((student, idx) => (
              <article
                key={student.id}
                className={`w-[82%] shrink-0 snap-start md:w-auto bento-card p-4 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-editorial-lg hover:-translate-y-0.5 ${
                  idx === 0 ? "border-brass-400/50 ring-1 ring-brass-400/20" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                      <div
                        className={`flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl font-display text-sm sm:text-base font-semibold ${
                          student.rank === 1
                            ? "bg-forest-950 text-brass-300"
                            : "bg-forest-100 text-forest-800"
                        }`}
                      >
                        {getInitials(student.name)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg sm:text-2xl font-medium text-ink leading-tight truncate">
                          {student.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {student.classLevel} · {student.board}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brass-100 px-2.5 py-1 font-mono text-[10px] font-medium text-brass-600">
                      <Award className="h-3 w-3" />
                      #{student.rank}
                    </span>
                  </div>

                  {/* Score + Slim Progress Bar */}
                  <div className="mt-6 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {student.batch} Batch
                    </span>
                    <span className="font-display text-3xl font-semibold text-forest-800 tabular-nums">
                      {student.percentage}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-canvas-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${student.percentage}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.85, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-forest-700 to-brass-500"
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ink/[0.07] pt-4">
                  {student.achievements.map((badge) => (
                    <span
                      key={badge}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        badge === "Cohort Topper" || badge === "95%+ Scholar"
                          ? "bg-brass-100 text-brass-600"
                          : "bg-forest-50 text-forest-800"
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Compact Honour Roll Strip */}
          <div className="mt-4 sm:mt-6 rounded-2xl sm:rounded-3xl border border-ink/[0.08] bg-white px-4 py-3 sm:px-6 sm:py-4 shadow-editorial flex flex-col lg:flex-row lg:items-center gap-2.5 sm:gap-3 lg:gap-5">
            <span className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-forest-700">
              Also 90%+
            </span>
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar pb-0.5 md:flex-wrap md:overflow-visible gap-2 flex-1">
              {honourRoll.map((student) => (
                <Link
                  key={student.id}
                  to="/achievers"
                  className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-ink/[0.08] bg-canvas/70 px-3 py-1.5 text-xs transition-colors hover:border-forest-700/30 hover:bg-forest-50"
                >
                  <span className="font-semibold text-ink">{student.name}</span>
                  <span className="font-mono text-[11px] text-forest-800 tabular-nums">
                    {student.percentage}%
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/achievers"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-900"
            >
              <span>See all {ACHIEVERS_DATA.length}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-950/95 p-4 sm:p-8 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen preview"
              className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 sm:top-5 sm:right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.caption}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative max-w-5xl w-full"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] w-full rounded-2xl object-contain"
              />
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-canvas">
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="rounded-full bg-brass-400/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brass-300">
                      {activePhoto.tag}
                    </span>
                    <span className="font-mono text-xs text-canvas/60 tabular-nums">
                      {String(safeIndex + 1).padStart(2, "0")} / {String(visibleImages.length).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="font-display text-xl">{activePhoto.caption}</p>
                  <p className="text-sm text-canvas/70">{activePhoto.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/15"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/15"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Swipe;
