import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
import goalClassesOneToFourImage from '../assets/goal-classes-1-4.webp';
import goalClassesFiveToTenImage from '../assets/goal-classes-5-10.webp';
import siteMarkup from './content/site.html?raw';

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
    .replace('__hero_student_asset__', heroStudentVisual)
    .replace('__goal_jee__', goalJeeImage)
    .replace('__goal_neet__', goalNeetImage)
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
      root.querySelectorAll('.hero .eyebrow, .hero h1, .hero-subtitle, .hero .lead, .hero .actions a'),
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
      <motion.nav
        className="mobile-action-bar"
        aria-label="Quick contact actions"
        initial={{ opacity: 0, y: 56 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: 'easeOut', delay: 0.55 }}
      >
        <a href="tel:+917387859144"><span aria-hidden="true">☎</span>Call</a>
        <a
          href="https://wa.me/917387859144?text=Hello%20MJ%20Classes%2C%20I%20would%20like%20to%20know%20more%20about%20your%20courses."
          target="_blank"
          rel="noreferrer"
        >
          <span aria-hidden="true">✆</span>WhatsApp
        </a>
        <a className="mobile-demo-action" href="#admission"><span aria-hidden="true">↗</span>Book Demo</a>
      </motion.nav>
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
  return (
    <MotionConfig reducedMotion="user">
      <AnimatedWebsite />
    </MotionConfig>
  );
}
