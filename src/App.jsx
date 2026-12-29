import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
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
import mjClassesSealImage from '../assets/mj-classes-seal.webp';
import goalClassesOneToFourImage from '../assets/goal-classes-1-4.webp';
import goalClassesFiveToTenImage from '../assets/goal-classes-5-10.webp';
import siteMarkup from './content/site.html?raw';
import './logo-intro.css';

const INTRO_SESSION_KEY = 'mj-classes-logo-intro-played';

function IntroOverlay({ onComplete }) {
  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const letters = titleRef.current?.querySelectorAll('[data-intro-letter]') || [];
    const timeline = gsap.timeline({ onComplete });

    if (reducedMotion) {
      gsap.set([logoRef.current, titleRef.current, taglineRef.current], { autoAlpha: 1 });
      timeline.to(overlay, { autoAlpha: 0, duration: 0.35, delay: 0.55, ease: 'power1.out' });
      return () => timeline.kill();
    }

    gsap.set(logoRef.current, { autoAlpha: 0, scale: 0.72, rotate: -5 });
    gsap.set(letters, { autoAlpha: 0, y: 20, rotateX: -45, transformOrigin: '50% 100%' });
    gsap.set(taglineRef.current, { autoAlpha: 0, y: 10 });
    gsap.set(overlay, { autoAlpha: 1 });

    timeline
      .to(logoRef.current, {
        autoAlpha: 1,
        scale: 1.04,
        rotate: 0,
        duration: 1.05,
        ease: 'power3.out',
      })
      .to(logoRef.current, { scale: 1, duration: 0.45, ease: 'power2.out' }, '-=0.25')
      .to(letters, {
        autoAlpha: 1,
        y: 0,
        rotateX: 0,
        duration: 0.72,
        stagger: 0.045,
        ease: 'back.out(1.35)',
      }, '-=0.05')
      .to(taglineRef.current, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out' }, '-=0.2')
      .to({}, { duration: 0.55 })
      .to(overlay, { autoAlpha: 0, duration: 0.75, ease: 'power2.inOut' });

    return () => timeline.kill();
  }, [onComplete]);

  return (
    <div className="logo-intro" ref={overlayRef} role="status" aria-label="MJ Classes">
      <div className="logo-intro__lockup">
        <img
          className="logo-intro__logo"
          ref={logoRef}
          src={mjClassesSealImage}
          alt=""
          aria-hidden="true"
        />
        <h1 className="logo-intro__title" ref={titleRef} aria-label="MJ CLASSES">
          {'MJ CLASSES'.split('').map((letter, index) => (
            <span
              className="logo-intro__letter"
              data-intro-letter
              aria-hidden="true"
              key={`${letter}-${index}`}
            >
              {letter === ' ' ? '\u00a0' : letter}
            </span>
          ))}
        </h1>
        <p className="logo-intro__tagline" ref={taglineRef}>LEARN <span>•</span> THINK <span>•</span> PROGRESS</p>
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

function SiteMarkup() {
  const markup = siteMarkup
    .replaceAll('__mj_classes_logo__', mjClassesSealImage)
    .replace('__hero_student_asset__', heroStudentVisual)
    .replace('__goal_jee__', goalJeeImage)
    .replace('__goal_neet__', goalNeetImage)
    .replace('__goal_commerce__', goalCommerceImage)
    .replace('__student_classroom__', studentHubClassroomImage)
    .replace('__goal_classes_1_4__', goalClassesOneToFourImage)
    .replace('__goal_classes_5_10__', goalClassesFiveToTenImage);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}

function MotionEnhancements({ scope, animate }) {
  const { scrollY, scrollYProgress } = useScroll();
  const skyParallax = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const [timelineRange, setTimelineRange] = useState([0, 1]);
  const [timelineMount, setTimelineMount] = useState(null);
  const [activeFilterButton, setActiveFilterButton] = useState(null);
  const timelineProgress = useTransform(scrollY, timelineRange, [0, 1], { clamp: true });

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return undefined;

    const heroItems = Array.from(
      root.querySelectorAll('.hero .eyebrow, .hero h1, .hero-subtitle, .hero .lead, .hero-note'),
    );
    animate(
      heroItems,
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.5, ease: 'easeOut', delay: stagger(0.075) },
    );

    const revealed = new WeakSet();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealObserver.unobserve(entry.target);
          animate(
            entry.target,
            { opacity: [0, 1], y: [14, 0] },
            { duration: 0.48, ease: 'easeOut' },
          ).then(() => entry.target.style.removeProperty('opacity'));
        });
      },
      { threshold: 0.14 },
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

    const filterRoot = root.querySelector('#course-filters');
    const updateFilter = () => setActiveFilterButton(filterRoot?.querySelector('button.selected') || null);
    updateFilter();
    const filterObserver = filterRoot
      ? new MutationObserver(updateFilter)
      : null;
    filterObserver?.observe(filterRoot, { subtree: true, attributes: true, attributeFilter: ['class'] });

    return () => {
      contentObserver.disconnect();
      revealObserver.disconnect();
      filterObserver?.disconnect();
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
      {activeFilterButton &&
        createPortal(
          <motion.span
            className="course-filter-pill"
            layoutId="course-filter-active-pill"
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
            aria-hidden="true"
          />,
          activeFilterButton,
        )}
    </>
  );
}

function AnimatedWebsite() {
  const [scope, animate] = useAnimate();

  return (
    <div className="app-motion-root" ref={scope}>
      <SiteMarkup />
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
