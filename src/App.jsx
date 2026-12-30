import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  MotionConfig,
  motion,
  stagger,
  useAnimate,
  useScroll,
  useTransform,
} from 'framer-motion';
import legacyScript from '../script.js?raw';
import heroStudentVisual from '../assets/mj-hero-student.webp';
import goalJeeImage from '../assets/goal-jee.webp';
import goalNeetImage from '../assets/goal-neet.webp';
import goalCommerceImage from '../assets/goal-commerce-young-adult.webp';
import studentHubClassroomImage from '../assets/student-hub-classroom.webp';
import mjClassesSealSmall from '../assets/mj-classes-seal-small.webp';
import goalClassesOneToFourImage from '../assets/goal-classes-1-4.webp';
import goalClassesFiveToTenImage from '../assets/goal-classes-5-10.webp';
import siteMarkup from './content/site.html?raw';
import './logo-intro.css';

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
        <img className="logo-intro__logo" src={mjClassesSealSmall} alt="" aria-hidden="true" />
        <p className="logo-intro__title" aria-hidden="true">
          {'MJ CLASSES'.split('').map((letter, index) => (
            <span className="logo-intro__letter" style={{ '--i': index }} key={`${letter}-${index}`}>
              {letter === ' ' ? '\u00a0' : letter}
            </span>
          ))}
        </p>
        <p className="logo-intro__tagline">LEARN <span>•</span> THINK <span>•</span> PROGRESS</p>
      </div>
    </div>
  );
}

function LegacyInteractions() {
  useEffect(() => {
    if (window.__mjClassesLegacyLoaded) return;
    window.__mjClassesLegacyLoaded = true;
    const script = document.createElement('script');
    script.text = legacyScript;
    script.dataset.mjClasses = 'legacy';
    document.body.appendChild(script);
  }, []);

  return null;
}

// Holds the motion scope: this ref must be attached before MotionEnhancements' layout effect runs,
// so it belongs on this earlier sibling and not on their shared parent.
function SiteMarkup({ ref }) {
  const markup = siteMarkup
    .replaceAll('__mj_classes_logo__', mjClassesSealSmall)
    .replace('__hero_student_asset__', heroStudentVisual)
    .replace('__goal_jee__', goalJeeImage)
    .replace('__goal_neet__', goalNeetImage)
    .replace('__goal_commerce__', goalCommerceImage)
    .replace('__student_classroom__', studentHubClassroomImage)
    .replace('__goal_classes_1_4__', goalClassesOneToFourImage)
    .replace('__goal_classes_5_10__', goalClassesFiveToTenImage);
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: markup }} />;
}

function MotionEnhancements({ scope, animate }) {
  const { scrollY, scrollYProgress } = useScroll();
  const skyParallax = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const [timelineRange, setTimelineRange] = useState([0, 1]);
  const [timelineMount, setTimelineMount] = useState(null);
  const timelineProgress = useTransform(scrollY, timelineRange, [0, 1], { clamp: true });

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const heroItems = Array.from(
      root.querySelectorAll('.hero .eyebrow, .hero h1, .hero-subtitle, .hero .lead, .hero-actions, .hero-facts, .hero-visual'),
    );
    animate(
      heroItems,
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.5, ease: 'easeOut', delay: stagger(0.075) },
    );

    // Cards that share a row follow each other in; everything else reveals immediately.
    const revealDelay = (element) => {
      if (!element.matches('.course-card, .goal-card, .stats-grid article')) return 0;
      return (Array.from(element.parentElement.children).indexOf(element) % 4) * 0.07;
    };
    const revealed = new WeakSet();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealObserver.unobserve(entry.target);
          animate(
            entry.target,
            { opacity: [0, 1], y: [14, 0] },
            { duration: 0.5, ease: 'easeOut', delay: revealDelay(entry.target) },
          ).then(() => entry.target.style.removeProperty('opacity'));
        });
      },
      // The tall top margin also reveals anything a fast scroll or jump has already passed.
      { threshold: 0.14, rootMargin: '100000px 0px 0px 0px' },
    );

    const revealSelector =
      '.pagehead, .goal-section, .stats-strip, .section-title, .goal-card, .stats-grid article, .course-card, .principles article, .proof-card, .steps article, .faq details, .dark .split, .band .split';
    const observeReveals = () => {
      root.querySelectorAll(revealSelector).forEach((element) => {
        if (revealed.has(element)) return;
        revealed.add(element);
        element.style.opacity = '0';
        revealObserver.observe(element);
      });
    };
    observeReveals();
    const contentObserver = new MutationObserver(observeReveals);
    contentObserver.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

    const method = root.querySelector('.principles');
    const measureMethod = () => {
      if (!method) return;
      const top = method.getBoundingClientRect().top + window.scrollY;
      setTimelineRange([
        top - window.innerHeight * 0.78,
        top + method.offsetHeight - window.innerHeight * 0.28,
      ]);
    };
    const mount = root.querySelector('#principles-progress-mount');
    if (mount) setTimelineMount(mount);
    measureMethod();
    window.addEventListener('resize', measureMethod, { passive: true });

    return () => {
      contentObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener('resize', measureMethod);
    };
  }, [animate, scope]);

  return (
    <>
      <motion.div className="sky-backdrop" aria-hidden="true" style={{ y: skyParallax }}>
        <span className="sky-cloud-float sky-cloud-float-one" />
        <span className="sky-cloud-float sky-cloud-float-two" />
      </motion.div>
      <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      {timelineMount &&
        createPortal(
          <motion.span className="principles-progress-fill" style={{ scaleY: timelineProgress }} />,
          timelineMount,
        )}
    </>
  );
}

function AnimatedWebsite() {
  const [scope, animate] = useAnimate();

  return (
    <div className="app-motion-root">
      <SiteMarkup ref={scope} />
      <MotionEnhancements scope={scope} animate={animate} />
      <LegacyInteractions />
    </div>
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
      <AnimatedWebsite />
      {showIntro && <IntroOverlay onComplete={completeIntro} />}
    </MotionConfig>
  );
}
