import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, BookOpen, GraduationCap, Trophy, MessageCircle } from "lucide-react";
import { BRAND } from "../../data/siteData";

const MobileTabBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isHome = pathname === "/";
  const isAchievers = pathname === "/achievers";
  const isEnroll = pathname === "/enroll";

  const scrollHomeTop = () => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToPrograms = (e) => {
    e.preventDefault();
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    } else {
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 md:hidden print:hidden border-t border-ink/[0.08] bg-[#FAF8F4]/96 backdrop-blur-md pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_-14px_rgba(17,24,22,0.14)]"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-2">
        {/* Home */}
        <Link
          to="/"
          onClick={scrollHomeTop}
          aria-label="Home"
          className={`flex flex-col items-center justify-center gap-1 py-1.5 transition-colors ${
            isHome ? "text-forest-800" : "text-ink-muted active:text-ink"
          }`}
        >
          <Home className="h-[21px] w-[21px]" strokeWidth={isHome ? 2.2 : 1.75} />
          <span
            className={`h-1 w-1 rounded-full transition-opacity ${
              isHome ? "bg-brass-500 opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Programs */}
        <a
          href="/#services"
          onClick={goToPrograms}
          aria-label="Programs"
          className="flex flex-col items-center justify-center gap-1 py-1.5 text-ink-muted transition-colors active:text-ink"
        >
          <BookOpen className="h-[21px] w-[21px]" strokeWidth={1.75} />
          <span className="h-1 w-1 rounded-full opacity-0" />
        </a>

        {/* Raised Center Action Button (Enroll) */}
        <div className="flex flex-col items-center justify-end">
          <Link
            to="/enroll"
            aria-label="Enroll for 2026–27"
            className={`-mt-6 flex h-[54px] w-[54px] items-center justify-center rounded-full ring-4 ring-[#FAF8F4] dark:ring-[#09090B] shadow-[0_10px_24px_-6px_rgba(200,150,62,0.6)] transition-transform active:scale-95 ${
              isEnroll
                ? "bg-forest-900 text-brass-300"
                : "bg-gradient-to-br from-brass-400 to-brass-600 text-white"
            }`}
          >
            <GraduationCap className="h-6 w-6" strokeWidth={2.1} />
          </Link>
          <span
            className={`mt-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.08em] ${
              isEnroll ? "text-forest-900" : "text-brass-600"
            }`}
          >
            Enroll
          </span>
        </div>

        {/* Achievers */}
        <Link
          to="/achievers"
          aria-label="Hall of Achievers"
          className={`flex flex-col items-center justify-center gap-1 py-1.5 transition-colors ${
            isAchievers ? "text-forest-800" : "text-ink-muted active:text-ink"
          }`}
        >
          <Trophy className="h-[21px] w-[21px]" strokeWidth={isAchievers ? 2.2 : 1.75} />
          <span
            className={`h-1 w-1 rounded-full transition-opacity ${
              isAchievers ? "bg-brass-500 opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* WhatsApp */}
        <a
          href={BRAND.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex flex-col items-center justify-center gap-1 py-1.5 text-ink-muted transition-colors active:text-forest-700"
        >
          <MessageCircle className="h-[21px] w-[21px] text-forest-700" strokeWidth={1.85} />
          <span className="h-1 w-1 rounded-full opacity-0" />
        </a>
      </div>
    </nav>
  );
};

export default MobileTabBar;
