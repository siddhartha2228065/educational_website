import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone, IndianRupee, Sun, Moon } from "lucide-react";
import logo from "../../assets/hero1.jpg";
import { BRAND } from "../../data/siteData";
import { useTheme } from "../../utils/theme";

const NAV_LINKS = [
  { label: "Home", to: "/", hash: null },
  { label: "Programs", to: "/", hash: "services" },
  { label: "Materials", to: "/materials", hash: null },
  { label: "About", to: "/", hash: "about" },
  { label: "Gallery", to: "/", hash: "gallery" },
  { label: "Achievers", to: "/achievers", hash: null },
  { label: "Contact", to: "/", hash: "contact" },
];

const Navbar = ({ onOpenMobileDrawer }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      setActiveHash("");
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/") return;
    const sectionIds = ["services", "about", "gallery", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const resetTop = () => {
      if (window.scrollY < 260) setActiveHash("");
    };
    window.addEventListener("scroll", resetTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", resetTop);
    };
  }, [location.pathname]);

  const handleNavClick = (item, e) => {
    e.preventDefault();
    setMobileOpen(false);

    if (!item.hash) {
      if (item.to === "/" && location.pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveHash("");
      } else {
        navigate(item.to);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(item.hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    } else {
      const el = document.getElementById(item.hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHash(item.hash);
    }
  };

  const isActive = (item) => {
    if (item.to === "/achievers") return location.pathname === "/achievers";
    if (item.to === "/materials") return location.pathname === "/materials";
    if (location.pathname !== "/") return false;
    if (!item.hash) return activeHash === "";
    return activeHash === item.hash;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none md:px-6 md:pt-4">
      {/* Mobile-only minimal top bar matching reference screenshot (< 768px) */}
      <div
        className={`md:hidden pointer-events-auto relative flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2.5 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF8F4]/98 border-b border-ink/[0.08] backdrop-blur-md shadow-sm"
            : "bg-[#FAF8F4]/95"
        }`}
      >
        <button
          type="button"
          onClick={onOpenMobileDrawer}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/[0.08] bg-white text-ink shadow-sm transition-transform active:scale-90"
        >
          {/* Minimal staggered 3-line menu icon */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-[18px] w-[18px]"
            aria-hidden="true"
          >
            <path
              d="M4 7H14M4 12H20M4 17H11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <Link
          to="/"
          onClick={(e) => handleNavClick({ to: "/", hash: null }, e)}
          className="flex items-center gap-2 focus:outline-none"
          aria-label="Learners Point Coaching Centre Home"
        >
          <div className="h-8 w-8 overflow-hidden rounded-full border border-brass-500/40 bg-white keep-light shadow-sm">
            <img
              src={logo}
              alt="Learners Point logo"
              className="h-full w-full object-cover scale-110"
            />
          </div>
          <span className="font-display text-[1.08rem] font-bold tracking-[-0.02em] text-forest-950">
            Learners <span className="text-forest-700">Point</span>
          </span>
        </Link>

        <a
          href={BRAND.phonePrimaryHref}
          aria-label={`Call ${BRAND.phonePrimary}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/[0.08] bg-white text-forest-800 shadow-sm transition-transform active:scale-90"
        >
          <Phone className="h-[17px] w-[17px]" />
        </a>

        {/* Hairline scroll progress indicator */}
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-forest-700 via-brass-500 to-forest-700 opacity-70"
        />
      </div>

      {/* Desktop & Tablet Pill Navbar (EXACT ORIGINAL — >= 768px) */}
      <div
        className={`hidden md:block pointer-events-auto relative mx-auto max-w-7xl overflow-hidden rounded-full border transition-all duration-500 ${
          scrolled
            ? "border-ink/10 bg-[#FAF8F4]/94 shadow-pill backdrop-blur-md"
            : "border-ink/[0.06] bg-white/85 shadow-editorial backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2.5 sm:px-6">
          {/* Brand */}
          <Link
            to="/"
            onClick={(e) => handleNavClick({ to: "/", hash: null }, e)}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Learners Point Coaching Centre Home"
          >
            <div className="relative h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-full border border-brass-500/50 bg-white keep-light shadow-sm ring-2 ring-forest-700/10 transition-transform duration-300 group-hover:scale-105">
              <img
                src={logo}
                alt="Learners Point logo"
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <div className="leading-tight whitespace-nowrap shrink-0">
              <span className="block font-display text-lg sm:text-[1.35rem] font-bold tracking-[-0.02em] text-forest-950">
                Learners <span className="text-forest-700">Point</span>
              </span>
              <span className="hidden sm:block font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-brass-600">
                Coaching Centre · Est. 2010
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item);
              return (
                <a
                  key={item.label}
                  href={item.hash ? `/#${item.hash}` : item.to}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`relative rounded-full px-3 2xl:px-4 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                    active ? "text-forest-900" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-forest-100/80 dark:bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={BRAND.phonePrimaryHref}
              aria-label={`Call ${BRAND.phonePrimary}`}
              className="inline-flex sm:hidden h-10 w-10 items-center justify-center rounded-full border border-forest-700/15 bg-forest-50 text-forest-800 transition-colors active:bg-forest-100"
            >
              <Phone className="h-4 w-4" />
            </a>

            <a
              href={BRAND.phonePrimaryHref}
              className="hidden 2xl:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-forest-700 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-brass-600" />
              <span className="tabular-nums">{BRAND.phonePrimary}</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-forest-700/35 hover:text-forest-700 active:scale-95"
            >
              {isDark ? <Sun className="h-[17px] w-[17px] text-brass-300" /> : <Moon className="h-[17px] w-[17px]" />}
            </button>

            <Link
              to="/enroll?mode=pay"
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-brass-500/45 dark:border-brass-400/60 bg-brass-50/90 px-4 py-2.5 text-sm font-semibold text-forest-900 dark:!text-brass-300 transition-all duration-300 hover:border-brass-500 hover:bg-brass-100 active:scale-[0.98] whitespace-nowrap"
            >
              <IndianRupee className="h-3.5 w-3.5 text-brass-600 dark:!text-brass-300" />
              <span>Pay Fees</span>
            </Link>

            <Link
              to="/enroll"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] transition-all duration-300 hover:bg-forest-800 hover:shadow-md active:scale-[0.98] whitespace-nowrap"
            >
              <span>Enroll Now</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-canvas-muted"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll progress indicator hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-forest-700 via-brass-500 to-forest-700 opacity-75"
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto xl:hidden mx-auto mt-2 max-w-md overflow-hidden rounded-3xl border border-ink/10 bg-[#FAF8F4]/98 p-4 shadow-editorial-lg"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const active = isActive(item);
                return (
                  <a
                    key={item.label}
                    href={item.hash ? `/#${item.hash}` : item.to}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-forest-100/80 text-forest-900"
                        : "text-ink-secondary hover:bg-canvas-muted hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-forest-700" />}
                  </a>
                );
              })}
              <div className="my-2 h-px bg-ink/10" />
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center justify-between rounded-2xl border border-ink/10 bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-canvas-muted"
              >
                <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                {isDark ? <Sun className="h-4 w-4 text-brass-300" /> : <Moon className="h-4 w-4 text-forest-700" />}
              </button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  to="/enroll?mode=pay"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full border-brass-500/45 bg-brass-50/90 text-forest-900 hover:bg-brass-100"
                >
                  <IndianRupee className="h-4 w-4 text-brass-600" />
                  <span>Pay Fees</span>
                </Link>
                <Link
                  to="/enroll"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full"
                >
                  <span>Enroll Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
