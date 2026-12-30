import { motion } from "framer-motion";
import logo from "../../assets/hero1.jpg";
import { BRAND } from "../../data/siteData";

const Loading = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas px-6"
      role="status"
      aria-label="Loading Learners Point"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center"
      >
        <div className="h-20 w-20 overflow-hidden rounded-full border border-ink/10 bg-white keep-light shadow-editorial">
          <img
            src={logo}
            alt="Learners Point"
            className="h-full w-full object-cover scale-110"
          />
        </div>
        <p className="mt-5 font-display text-2xl font-medium tracking-tight text-ink">
          {BRAND.name}
        </p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
          {BRAND.tagline}
        </p>
        <div className="mt-7 h-[2px] w-40 overflow-hidden rounded-full bg-ink/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-gradient-to-r from-forest-700 via-brass-500 to-forest-700"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Loading;
