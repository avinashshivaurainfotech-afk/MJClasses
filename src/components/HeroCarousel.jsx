import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import seal from '../../assets/mj-classes-seal-small.webp';
import { slides } from '../data/hero.js';
import { t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';
import { useEnquiry } from './Enquiry.jsx';
import Icon from './Icon.jsx';
import { SplitHeading, WhatsAppButton } from './ui.jsx';

const AUTOPLAY_MS = 6500;
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;
// The logo intro covers the page for about this long on the first visit.
const INTRO_MS = 950;

// The text of a slide rises in line by line once the slide is showing. A slide that leaves keeps its
// text until it is out of sight. The photo never turns transparent, so the page does not load blank.
const EASE = [0.22, 1, 0.36, 1];
const AFTER_EXIT = { duration: 0, delay: 0.65 };
const copyMotion = { hide: {}, show: { transition: { delayChildren: 0.12, staggerChildren: 0.08 } } };
const lineMotion = {
  hide: { opacity: 0, y: 22, transition: AFTER_EXIT },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};
const visualMotion = {
  hide: { y: 16, scale: 0.97, transition: AFTER_EXIT },
  show: { y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

function SlideAction({ action, className }) {
  const openEnquiry = useEnquiry();
  if (action.to) return <Link className={className} to={action.to}>{t(action.label)}</Link>;
  if (action.whatsapp) return <WhatsAppButton href={whatsappLink(action.whatsapp)}>{action.label}</WhatsAppButton>;
  return (
    <button type="button" className={className} onClick={() => openEnquiry({ purpose: action.enquiry })}>
      {t(action.label)}
    </button>
  );
}

function Slide({ slide, index, active, entered }) {
  const state = active && entered ? 'show' : 'hide';
  return (
    <div
      className="hero-slide"
      role="group"
      aria-roledescription="slide"
      aria-label={t('Slide {n} of {total}', { n: index + 1, total: slides.length })}
      inert={!active}
    >
      <div className="wrap hero">
        <motion.div variants={copyMotion} initial={false} animate={state}>
          <motion.div className="hero-pills" variants={lineMotion}>
            <div className="eyebrow eyebrow--pill">{t(slide.eyebrow)}</div>
            {slide.boards && <div className="board-pill"><Icon name="tick" />{t('SSC · CBSE · ICSE')}</div>}
          </motion.div>
          <motion.div variants={lineMotion}><SplitHeading as={index === 0 ? 'h1' : 'h2'} className="hero-title" text={slide.title} /></motion.div>
          <motion.p className="lead" variants={lineMotion}>{t(slide.lead)}</motion.p>
          <motion.div className="actions" variants={lineMotion}>
            <SlideAction action={slide.primary} className="btn btn--primary btn--large" />
            <SlideAction action={slide.secondary} className="btn btn--outline btn--large" />
          </motion.div>
          {slide.facts && (
            <motion.ul className="hero-facts" variants={lineMotion} aria-label={t('At a glance')}>
              {slide.facts.map(([title, detail]) => (
                <li key={title}><b>{t(title)}</b><span>{t(detail)}</span></li>
              ))}
            </motion.ul>
          )}
        </motion.div>
        <motion.div className="hero-visual" variants={visualMotion} initial={false} animate={state}>
          <img className="hero-photo" style={{ '--ratio': slide.ratio }} src={slide.image} alt={t(slide.alt)} draggable="false" fetchPriority={index === 0 ? 'high' : 'low'} />
          <div className="hero-note">
            <img src={seal} alt="" width="50" height="50" />
            <p><b>{t(slide.note)}</b><small>{t('LEARN · THINK · PROGRESS')}</small></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function HeroCarousel() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [entered, setEntered] = useState(false);
  const dragged = useRef(false);
  const autoplay = !reducedMotion && !stopped;

  const show = (next) => setIndex((next + slides.length) % slides.length);

  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), document.querySelector('.logo-intro') ? INTRO_MS : 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!autoplay || hovered || focused) return undefined;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % slides.length), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [autoplay, hovered, focused, index]);

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label={t('Highlights')}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <motion.div
        className="hero-swipe"
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.25}
        onPointerDownCapture={() => { dragged.current = false; }}
        onDragStart={() => { dragged.current = true; }}
        onDragEnd={(_, { offset, velocity }) => {
          if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) show(index + 1);
          else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) show(index - 1);
        }}
        onClickCapture={(event) => {
          // A swipe that ends on a link must not follow it.
          if (dragged.current) {
            event.preventDefault();
            event.stopPropagation();
          }
          dragged.current = false;
        }}
      >
        <motion.div
          className="hero-track"
          initial={false}
          animate={{ x: `${index * -100}%` }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.65, ease: EASE }}
        >
          {slides.map((slide, position) => (
            <Slide key={slide.name} slide={slide} index={position} active={position === index} entered={entered} />
          ))}
        </motion.div>
      </motion.div>

      <div className="hero-controls wrap">
        <button type="button" className="icon-btn" aria-label={t('Previous slide')} onClick={() => show(index - 1)}>←</button>
        <div className="hero-dots">
          {slides.map((slide, position) => (
            <button
              type="button"
              key={slide.name}
              aria-current={position === index}
              aria-label={t('Go to slide {n}: {name}', { n: position + 1, name: t(slide.name) })}
              onClick={() => show(position)}
            />
          ))}
        </div>
        <button type="button" className="icon-btn" aria-label={t('Next slide')} onClick={() => show(index + 1)}>→</button>
        {!reducedMotion && (
          <button
            type="button"
            className={`icon-btn hero-pause${stopped ? ' is-stopped' : ''}`}
            aria-label={t(stopped ? 'Play slides' : 'Pause slides')}
            onClick={() => setStopped(!stopped)}
          />
        )}
      </div>
    </section>
  );
}
