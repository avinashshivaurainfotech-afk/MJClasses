import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import seal from '../../assets/mj-classes-seal-small.webp';
import { slides } from '../data/hero.js';
import { t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';
import { useEnquiry } from './Enquiry.jsx';
import { SplitHeading, WhatsAppButton } from './ui.jsx';

const AUTOPLAY_MS = 6500;
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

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

function Slide({ slide, index, active }) {
  return (
    <div
      className="hero-slide"
      role="group"
      aria-roledescription="slide"
      aria-label={t('Slide {n} of {total}', { n: index + 1, total: slides.length })}
      inert={!active}
    >
      <div className="wrap hero">
        <div>
          <div className="eyebrow eyebrow--pill">{t(slide.eyebrow)}</div>
          <SplitHeading as={index === 0 ? 'h1' : 'h2'} className="hero-title" text={slide.title} />
          <p className="lead">{t(slide.lead)}</p>
          <div className="actions">
            <SlideAction action={slide.primary} className="btn btn--primary btn--large" />
            <SlideAction action={slide.secondary} className="btn btn--outline btn--large" />
          </div>
          {slide.facts && (
            <ul className="hero-facts" aria-label={t('At a glance')}>
              {slide.facts.map(([title, detail]) => (
                <li key={title}><b>{t(title)}</b><span>{t(detail)}</span></li>
              ))}
            </ul>
          )}
        </div>
        <div className="hero-visual">
          <img className="hero-photo" src={slide.image} alt={t(slide.alt)} draggable="false" fetchPriority={index === 0 ? 'high' : 'low'} />
          <div className="hero-note">
            <img src={seal} alt="" width="56" height="56" />
            <p><b>{t(slide.note)}</b><small>{t('LEARN · THINK · PROGRESS')}</small></p>
          </div>
        </div>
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
  const dragged = useRef(false);
  const autoplay = !reducedMotion && !stopped;

  const show = (next) => setIndex((next + slides.length) % slides.length);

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
          transition={reducedMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {slides.map((slide, position) => (
            <Slide key={slide.name} slide={slide} index={position} active={position === index} />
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
