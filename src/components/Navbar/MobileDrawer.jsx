import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  X,
  Home,
  BookOpen,
  Award,
  Images,
  Trophy,
  PhoneCall,
  GraduationCap,
  MessageCircle,
  MapPin,
  IndianRupee,
  FileText,
  Sun,
  Moon,
} from "lucide-react";
import logo from "../../assets/hero1.jpg";
import { BRAND } from "../../data/siteData";
import { useTheme } from "../../utils/theme";

const DRAWER_LINKS = [
  { label: "Home", to: "/", hash: null, icon: Home },
  { label: "Programs", to: "/", hash: "services", icon: BookOpen },
  { label: "Study Materials", to: "/materials", hash: null, icon: FileText },
  { label: "Why Us", to: "/", hash: "about", icon: Award },
  { label: "Gallery", to: "/", hash: "gallery", icon: Images },
  { label: "Achievers", to: "/achievers", hash: null, icon: Trophy },
  { label: "Enroll", to: "/enroll", hash: null, icon: GraduationCap },
  { label: "Pay Fees", to: "/enroll?mode=pay", hash: null, icon: IndianRupee },
  { label: "Contact", to: "/", hash: "contact", icon: MapPin },
];

const MobileDrawer = ({ isOpen, onClose }) => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (item, e) => {
    e.preventDefault();
    onClose({ restoreScroll: false });

    const scrollToSection = (id, attempts = 0) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (attempts < 10) {
        setTimeout(() => scrollToSection(id, attempts + 1), 80);
      }
    };

    // Wait for drawer close spring (340ms) to finish un-fixing the shell before navigating/scrolling
    setTimeout(() => {
      if (!item.hash) {
        const currentFull = `${location.pathname}${location.search}`;
        if (item.to !== currentFull) {
          navigate(item.to);
        }
        window.scrollTo({ top: 0, behavior: item.to === currentFull ? "smooth" : "auto" });
        return;
      }

      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => scrollToSection(item.hash), 280);
      } else {
        scrollToSection(item.hash);
      }
    }, 360);
  };

  const isActive = (item) => {
    if (item.hash) {
      return location.pathname === "/" && location.hash === `#${item.hash}`;
    }
    if (item.to.includes("?")) {
      return `${location.pathname}${location.search}` === item.to;
    }
    return location.pathname === item.to && !location.hash && !location.search;
  };

  return (
    <aside
      aria-label="Mobile menu"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-10 md:hidden bg-gradient-to-br from-forest-700 via-forest-800 to-forest-950 dark:from-[#161128] dark:via-[#0F0D18] dark:to-[#09090B] text-canvas transition-opacity duration-300 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Subtle architectural glow (pure radial-gradient — zero GPU blur pass) */}
      {isOpen && (
        <>
          <div className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 bg-[radial-gradient(circle,rgba(26,127,98,0.32)_0%,transparent_70%)]" />
          <div className="pointer-events-none absolute bottom-10 left-8 h-56 w-56 bg-[radial-gradient(circle,rgba(218,176,97,0.14)_0%,transparent_70%)]" />
        </>
      )}

      <div className="relative flex h-[100dvh] flex-col justify-between px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {/* Top Row: Brand Avatar & Close Circle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-white/25 bg-white keep-light shadow-sm">
              <img
                src={logo}
                alt="Learners Point"
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold text-white">
                Learners Point
              </p>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-brass-300">
                Est. {BRAND.founded} · Lucknow
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition-transform active:scale-90"
            >
              {isDark ? <Sun className="h-5 w-5 text-brass-300" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => onClose()}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition-transform active:scale-90"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Navigation Links (kept inside left 66% so peeking card never covers text) */}
        <nav className="my-auto max-w-[66%] py-6">
          <ul className="space-y-1.5">
            {DRAWER_LINKS.map((item, idx) => {
              const Icon = item.icon;
              const active = isActive(item);
              return (
                <motion.li
                  key={item.label}
                  initial={false}
                  animate={
                    isOpen
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -16 }
                  }
                  transition={{
                    duration: 0.28,
                    delay: isOpen ? 0.06 + idx * 0.032 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={item.hash ? `/#${item.hash}` : item.to}
                    onClick={(e) => handleLinkClick(item, e)}
                    className={`group flex items-center gap-3.5 rounded-2xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                      active
                        ? "bg-white/15 text-white"
                        : "text-white/80 active:bg-white/10 active:text-white"
                    }`}
                  >
                    <Icon
                      className={`h-[19px] w-[19px] shrink-0 ${
                        active ? "text-brass-300" : "text-white/75"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Direct Actions */}
        <div className="max-w-[66%] space-y-2 border-t border-white/15 pt-4">
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onClose()}
            className="flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium text-white/85 active:bg-white/10"
          >
            <MessageCircle className="h-[18px] w-[18px] text-brass-300 shrink-0" />
            <span>WhatsApp Desk</span>
          </a>
          <a
            href={BRAND.phonePrimaryHref}
            onClick={() => onClose()}
            className="flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium text-white/85 active:bg-white/10"
          >
            <PhoneCall className="h-[18px] w-[18px] text-white/75 shrink-0" />
            <span className="tabular-nums">{BRAND.phonePrimary}</span>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default MobileDrawer;
