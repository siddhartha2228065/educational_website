import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar/Navbar";
import MobileDrawer from "./components/Navbar/MobileDrawer";
import MobileTabBar from "./components/Navbar/MobileTabBar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import CardSection from "./components/Card/Card";
import Swipe from "./components/Swipe/Swipe";
import Contact from "./components/contact/Contact";
import Footer from "./components/Footer/Footer";
import Loading from "./components/Loading/Loading";
import ChatWidget from "./components/ChatWidget/ChatWidget";

const EnrollPage = lazy(() => import("./components/Enroll/Enroll"));
const AchieversApp = lazy(() => import("./components/Achiver/Achiver"));
const StudentFeeTracker = lazy(() => import("./components/Feetraker/Feetraker"));
const StudyMaterials = lazy(() => import("./components/StudyMaterials/StudyMaterials"));
import MaterialsPreview from "./components/StudyMaterials/MaterialsPreview";

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-canvas">
    <div className="h-7 w-7 animate-spin rounded-full border-2 border-forest-700/25 border-t-forest-700" />
  </div>
);

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const HomePage = () => (
  <PageTransition>
    <Hero />
    <Services />
    <MaterialsPreview />
    <CardSection />
    <Swipe />
    <Contact />
  </PageTransition>
);

const ContactPage = () => (
  <PageTransition>
    <div className="pt-16">
      <Contact />
    </div>
  </PageTransition>
);

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/enroll"
            element={
              <PageTransition>
                <EnrollPage />
              </PageTransition>
            }
          />
          <Route
            path="/achievers"
            element={
              <PageTransition>
                <AchieversApp />
              </PageTransition>
            }
          />
          <Route
            path="/materials"
            element={
              <PageTransition>
                <StudyMaterials />
              </PageTransition>
            }
          />
          <Route
            path="/fee-tracker"
            element={
              <PageTransition>
                <StudentFeeTracker />
              </PageTransition>
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/Contact" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [drawerLayerActive, setDrawerLayerActive] = useState(false);
  const savedScrollYRef = useRef(0);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 450);
    return () => clearTimeout(timer);
  }, []);

  const openMobileDrawer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    savedScrollYRef.current = window.scrollY;
    setDrawerLayerActive(true);
    setMobileDrawerOpen(true);
  }, []);

  const closeMobileDrawer = useCallback(({ restoreScroll = true } = {}) => {
    setMobileDrawerOpen(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setDrawerLayerActive(false);
      if (restoreScroll) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: savedScrollYRef.current, behavior: "auto" });
        });
      }
    }, 340);
  }, []);

  useEffect(() => {
    if (!drawerLayerActive) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") closeMobileDrawer();
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileDrawerOpen(false);
        setDrawerLayerActive(false);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [drawerLayerActive, closeMobileDrawer]);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  return (
    <Router>
      <div className="relative min-h-screen bg-canvas text-ink">
        <AnimatePresence>{showSplash && <Loading key="splash" />}</AnimatePresence>

        {/* Full-screen Forest-Green Mobile Drawer (behind the peeking page card) */}
        <MobileDrawer isOpen={mobileDrawerOpen} onClose={closeMobileDrawer} />

        {/* Main App Shell — scales & slides right on mobile when drawer opens */}
        <motion.div
          animate={
            mobileDrawerOpen
              ? { scale: 0.8, x: "66%", borderRadius: "2rem" }
              : { scale: 1, x: "0%", borderRadius: "0rem" }
          }
          transition={{ type: "spring", stiffness: 280, damping: 30, mass: 0.9 }}
          style={{
            transformOrigin: "left center",
          }}
          className={`relative z-20 flex min-h-screen flex-col bg-canvas ${
            drawerLayerActive
              ? "fixed inset-0 h-[100dvh] overflow-hidden shadow-[0_24px_60px_-12px_rgba(10,44,34,0.45)]"
              : ""
          }`}
        >
          {/* Tap-to-dismiss overlay covering the peeking card */}
          {mobileDrawerOpen && (
            <button
              type="button"
              onClick={() => closeMobileDrawer()}
              aria-label="Close navigation menu"
              className="absolute inset-0 z-[70] cursor-pointer bg-transparent md:hidden"
            />
          )}

          <div
            style={
              drawerLayerActive ? { marginTop: `-${savedScrollYRef.current}px` } : undefined
            }
            className="flex min-h-screen flex-col"
          >
            <Navbar onOpenMobileDrawer={openMobileDrawer} />
            <main className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
          </div>

          <MobileTabBar />
        </motion.div>

        <ChatWidget hiddenOnMobile={drawerLayerActive} />
      </div>
    </Router>
  );
};

export default App;
