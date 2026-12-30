import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  ClipboardList,
  FileText,
  ArrowUpRight,
  Upload,
  GraduationCap,
} from "lucide-react";
import {
  getTypeLabel,
  getBoardLabel,
  formatMaterialDate,
} from "../../data/materialsConfig";

const CATEGORY_CARDS = [
  {
    title: "Weekly Test Papers",
    board: "CBSE & ICSE",
    description:
      "Board-pattern unit tests, chapter assessments, and timed question papers for Classes 1–12.",
    type: "test-paper",
    icon: ClipboardList,
    badge: "Updated Weekly",
  },
  {
    title: "Chapter Notes & Guides",
    board: "CBSE & ICSE",
    description:
      "Concise formula sheets, solved numericals, diagrams, and crisp revision notes prepared by faculty.",
    type: "notes",
    icon: BookOpen,
    badge: "Concept Clarity",
  },
  {
    title: "Board Sample Papers",
    board: "Classes 9 – 12",
    description:
      "Previous-year papers, pre-board mock sets, and structured worksheets to build exam confidence.",
    type: "sample-paper",
    icon: GraduationCap,
    badge: "Exam Prep",
  },
];

const MaterialsPreview = () => {
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    let active = true;
    fetch("/api/materials", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.materials)) {
          setLatest(data.materials.slice(0, 3));
        }
      })
      .catch(() => {
        // Gracefully show category cards when API isn't reachable (e.g. plain Vite dev)
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="materials" className="relative py-16 sm:py-24 bg-canvas border-t border-ink/[0.06]">
      <div className="editorial-container">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <FileText className="h-3.5 w-3.5 text-brass-600" />
              Study Resource Library · Classes 1–12
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-ink leading-[1.08]">
              Test Papers &amp;{" "}
              <span className="italic font-normal text-forest-700">Study Material</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Dedicated PDF library for both <strong className="text-ink font-semibold">CBSE</strong> and{" "}
              <strong className="text-ink font-semibold">ICSE / CISCE</strong> batches—uploaded directly by teachers so students can open and revise anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link to="/materials" className="btn-primary py-2.5 px-5 text-sm">
              <span>Browse Library</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/materials?upload=1" className="btn-secondary py-2.5 px-4 text-sm">
              <Upload className="h-4 w-4 text-brass-600" />
              <span>Teacher Upload</span>
            </Link>
          </div>
        </div>

        {/* Live Latest Uploads when available, else clean Category Showcase Cards */}
        {latest.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {latest.map((item, i) => (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex flex-col justify-between rounded-3xl border border-ink/[0.08] bg-canvas-muted/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-editorial"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-4">
                    <span className="rounded-full bg-white border border-ink/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-forest-800">
                      {getTypeLabel(item.type)}
                    </span>
                    <span className="rounded-full bg-white border border-ink/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink-secondary">
                      {getBoardLabel(item.board)}
                    </span>
                    <span className="rounded-full bg-white border border-ink/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink">
                      {item.classLevel}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-ink leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-forest-700">{item.subject}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-ink/[0.07] flex items-center justify-between text-xs">
                  <span className="text-ink-muted">{formatMaterialDate(item.createdAt)}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-forest-700 group-hover:translate-x-0.5 transition-transform">
                    Open File
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {CATEGORY_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <Link
                    to={`/materials?type=${card.type}`}
                    className="group flex h-full flex-col justify-between rounded-3xl border border-ink/[0.08] bg-canvas-muted/60 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-editorial"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-ink/[0.06] text-forest-700">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-white border border-ink/[0.06] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-forest-800">
                          {card.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-medium text-ink">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-ink/[0.07] flex items-center justify-between text-xs">
                      <span className="font-mono uppercase tracking-[0.12em] text-ink-muted">
                        {card.board}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-forest-700 group-hover:translate-x-0.5 transition-transform">
                        Open Section
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default MaterialsPreview;
