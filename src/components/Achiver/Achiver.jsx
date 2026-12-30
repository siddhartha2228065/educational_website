import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Award, Star, Trophy, Medal, Crown, Target } from "lucide-react";
import { ACHIEVERS_DATA } from "../../data/siteData";

const FILTERS = [
  { id: "all", label: "All Students" },
  { id: "2024–25", label: "2024–25 Batch" },
  { id: "Class 10", label: "Class 10" },
  { id: "Class 12", label: "Class 12" },
  { id: "Alumni Batch", label: "Alumni Batch" },
];

const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const RankIcon = ({ rank }) => {
  if (rank === 1) return <Crown className="h-4 w-4 text-brass-500" />;
  if (rank === 2) return <Medal className="h-4 w-4 text-ink-muted" />;
  if (rank === 3) return <Trophy className="h-4 w-4 text-amber-700" />;
  return <Star className="h-4 w-4 text-forest-700" />;
};

const AchieversApp = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const filteredStudents = useMemo(() => {
    let list = ACHIEVERS_DATA;

    if (activeFilter === "Class 10" || activeFilter === "Class 12") {
      list = list.filter((s) => s.classLevel === activeFilter);
    } else if (activeFilter !== "all") {
      list = list.filter((s) => s.batch === activeFilter);
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.classLevel.toLowerCase().includes(q) ||
          s.board.toLowerCase().includes(q) ||
          s.batch.toLowerCase().includes(q) ||
          s.achievements.some((a) => a.toLowerCase().includes(q))
      );
    }

    return [...list].sort((a, b) => b.percentage - a.percentage);
  }, [searchTerm, activeFilter]);

  const stats = useMemo(() => {
    const highest =
      filteredStudents.length > 0
        ? Math.max(...filteredStudents.map((s) => s.percentage))
        : 0;
    return {
      total: filteredStudents.length,
      highest: highest ? `${highest}%` : "—",
      distinctions: filteredStudents.filter((s) => s.percentage >= 90).length,
      average:
        filteredStudents.length > 0
          ? (
              filteredStudents.reduce((acc, s) => acc + s.percentage, 0) /
              filteredStudents.length
            ).toFixed(1)
          : "0.0",
    };
  }, [filteredStudents]);

  return (
    <section className="min-h-screen bg-canvas pt-28 pb-24 sm:pt-32 paper-texture">
      <div className="editorial-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <span className="eyebrow">
            <Trophy className="h-3.5 w-3.5 text-brass-600" />
            Official Board Results · Learners Point
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] text-ink leading-[1.06]">
            Our <span className="italic font-normal text-forest-700">Achievers</span>
          </h1>
          <p className="mt-4 text-base text-ink-secondary leading-relaxed">
            Celebrating real Class 10 and Class 12 board exam results achieved by our students in Lucknow—built on small batches, weekly tests, and steady mentorship.
          </p>
        </motion.div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Total Achievers", value: stats.total, icon: Target },
            { label: "Highest Score", value: stats.highest, icon: Crown },
            { label: "90%+ Scorers", value: stats.distinctions, icon: Award },
            { label: "Average Score", value: `${stats.average}%`, icon: Star },
          ].map((stat) => {
            const StatIcon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-3xl border border-ink/[0.08] bg-white p-6 shadow-editorial"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700 mb-4">
                  <StatIcon className="h-5 w-5" />
                </div>
                <p className="font-display text-3xl font-medium text-ink tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between rounded-3xl border border-ink/[0.08] bg-white p-4 shadow-editorial">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              placeholder="Search student name, Class 10, Class 12, CBSE..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full border border-ink/10 bg-canvas/70 pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? "text-canvas" : "text-ink-secondary hover:bg-canvas-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="achiever-filter-pill"
                      className="absolute inset-0 z-0 rounded-full bg-forest-700"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStudents.map((student, idx) => (
              <motion.article
                key={student.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.03, 0.3) }}
                className="bento-card p-6 flex flex-col justify-between hover:border-forest-700/25 hover:shadow-editorial-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-base font-semibold ${
                          student.rank === 1
                            ? "bg-forest-950 text-brass-300"
                            : "bg-forest-100 text-forest-800"
                        }`}
                      >
                        {getInitials(student.name)}
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-display text-xl font-medium text-ink leading-tight truncate">
                          {student.name}
                        </h2>
                        <p className="text-xs text-ink-muted mt-0.5">
                          {student.classLevel} · {student.board}
                        </p>
                      </div>
                    </div>

                    <div
                      title={`Rank #${student.rank} in cohort`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/[0.08] bg-canvas px-2.5 py-1 font-mono text-[10px] font-medium text-ink"
                    >
                      <RankIcon rank={student.rank} />
                      <span>#{student.rank}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-ink/[0.06] bg-canvas/70 p-3.5 text-center">
                    <div>
                      <p className="font-display text-xl font-semibold text-forest-800 tabular-nums">
                        {student.percentage}%
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                        Score
                      </p>
                    </div>
                    <div className="border-x border-ink/[0.08]">
                      <p className="font-display text-lg font-semibold text-ink">
                        {student.classLevel.replace("Class ", "")}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                        Class
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold text-ink mt-1.5">
                        {student.batch === "Alumni Batch" ? "Alumni" : student.batch}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted mt-0.5">
                        Batch
                      </p>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ink/[0.07] pt-4">
                  {student.achievements.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        tag === "Cohort Topper" || tag === "95%+ Scholar"
                          ? "bg-brass-100 text-brass-600"
                          : "bg-forest-50 text-forest-800"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-ink/[0.08] bg-white p-14 text-center shadow-editorial">
            <p className="font-display text-2xl text-ink">No matching achievers</p>
            <p className="mt-2 text-sm text-ink-muted">
              Try adjusting your search query or selecting &ldquo;All Students&rdquo;.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AchieversApp;
