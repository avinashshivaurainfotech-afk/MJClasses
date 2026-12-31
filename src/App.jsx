import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion';
import seal from '../assets/mj-classes-seal-small.webp';
import { EnquiryProvider } from './components/Enquiry.jsx';
import FloatingActions from './components/FloatingActions.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ThemeSky from './components/ThemeSky.jsx';
import { notFoundPage, pages } from './config/pages.js';
import { SITE_URL } from './config/site.js';
import { t, useLang } from './i18n/index.js';
import About from './pages/About.jsx';
import Admission from './pages/Admission.jsx';
import Contact from './pages/Contact.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import Courses from './pages/Courses.jsx';
import Faculty from './pages/Faculty.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Sanskar from './pages/Sanskar.jsx';

const INTRO_SESSION_KEY = 'mj-classes-logo-intro-played';

// The animation itself lives in logo-intro.css; the overlay's own fade-out ends the intro.
function IntroOverlay({ onComplete }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    // Any tap, key press or scroll jumps straight to the fade-out.
    const skip = () => {
      const [fade] = overlayRef.current?.getAnimations() ?? [];
      if (fade) fade.currentTime = Math.max(fade.currentTime ?? 0, fade.effect.getTiming().delay);
    };
    const skipEvents = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    skipEvents.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    return () => skipEvents.forEach((name) => window.removeEventListener(name, skip));
  }, []);

  return (
    <div
      className="logo-intro"
      ref={overlayRef}
      role="status"
      aria-label="MJ Classes"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onComplete();
      }}
    >
      <div className="logo-intro__lockup">
        <img className="logo-intro__logo" src={seal} alt="" aria-hidden="true" />
        <p className="logo-intro__title" aria-hidden="true">
          {'MJ CLASSES'.split('').map((letter, index) => (
            <span className="logo-intro__letter" style={{ '--i': index }} key={`${letter}-${index}`}>
              {letter === ' ' ? '\u00a0' : letter}
            </span>
          ))}
        </p>
        <p className="logo-intro__tagline">{t('LEARN · THINK · PROGRESS')}</p>
      </div>
    </div>
  );
}

/** Keep the tab title, description and canonical address in step with the page on screen. */
function usePageDetails(path, lang) {
  useEffect(() => {
    const page = pages.find((entry) => entry.path === path);
    const { title, description } = page ?? notFoundPage;
    document.title = t(title);
    document.querySelector('meta[name="description"]').content = t(description);
    document.querySelector('link[rel="canonical"]').href = SITE_URL + (page ? path : '/');
    document.querySelector('meta[name="robots"]').content = page ? 'index, follow' : 'noindex';
  }, [path, lang]);
}

function Site() {
  // Subscribing here re-renders every page when the language changes.
  const lang = useLang();
  const location = useLocation();
  const path = location.pathname.replace(/(.)\/+$/, '$1');
  const mainRef = useRef(null);
  const { scrollYProgress } = useScroll();
  usePageDetails(path, lang);

  const startAtTop = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainRef.current.focus({ preventScroll: true });
  };

  return (
    <EnquiryProvider>
      <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      <Header />
      <ThemeSky path={path} />
      <main ref={mainRef} tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false} onExitComplete={startAtTop}>
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:slug" element={<CourseDetail />} />
              <Route path="/sanskar-classes" element={<Sanskar />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admission" element={<Admission />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingActions />
    </EnquiryProvider>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return true;
    }
  });
  const completeIntro = useCallback(() => setShowIntro(false), []);

  useEffect(() => {
    if (!showIntro) return;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // The intro still completes if browser storage is unavailable.
    }
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      <Site />
      {showIntro && <IntroOverlay onComplete={completeIntro} />}
    </MotionConfig>
  );
}
