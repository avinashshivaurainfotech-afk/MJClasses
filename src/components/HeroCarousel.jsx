import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { t, useLang } from '../i18n/index.js';
import { business } from '../config/site.js';
import { SANSKAR_MESSAGE, whatsappLink } from '../whatsapp.js';
import heroStudent from '../../assets/mj-hero-student.webp';
import classroom from '../../assets/student-hub-classroom.webp';
import youngStudent from '../../assets/goal-classes-1-4.webp';
import seal from '../../assets/mj-classes-seal-small.webp';

const AUTOPLAY_MS = 6500;
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

const slides = [
  {
    name: 'Welcome',
    eyebrow: 'WELCOME TO MJ CLASSES · KHARADI',
    title: ['Learn Today,', 'Lead Tomorrow.'],
    subtitle: 'School and junior college learning in Kharadi.',
    lead: 'School support for Classes 1–10 SSC and CBSE, plus 11th–12th Science and Commerce learning in Kharadi.',
    primary: { label: 'Ask about classes', href: '#admission' },
    secondary: { label: 'Explore courses', href: '#courses' },
    facts: [
      ['Classes 1–10', 'SSC and CBSE'],
      ['11th–12th', 'Science and Commerce'],
      [business.days, business.hours],
    ],
    image: heroStudent,
    imageClass: 'hero-student-visual',
    alt: 'A cheerful student celebrating an achievement, surrounded by science and learning graphics.',
    note: 'Learning that grows with you',
  },
  {
    name: 'Admissions Open',
    eyebrow: 'ADMISSIONS OPEN',
    title: ['Admissions are open.', 'Find your batch.'],
    subtitle: 'Classes 1–10 SSC and CBSE, and 11th–12th Science and Commerce.',
    lead: 'Tell us the student’s class and we’ll share current batches, timings and fees.',
    primary: { label: 'Enquire about admission', href: '#admission' },
    secondary: {
      label: 'Ask on WhatsApp',
      message: 'Hello MJ Classes, I would like to know about admission, current batches and fees.',
    },
    image: classroom,
    alt: 'Illustrative classroom scene with students learning together',
    note: 'Clear teaching, steady guidance',
  },
  {
    name: 'Free Demo Class',
    eyebrow: 'FREE DEMO CLASS',
    title: ['See how we teach,', 'before you join.'],
    subtitle: 'Request a free demo class for your child.',
    lead: 'We’ll confirm a suitable day and time with you before the visit.',
    primary: { label: 'Book a free demo', href: '#admission' },
    secondary: {
      label: 'Ask on WhatsApp',
      message: 'Hello MJ Classes, I would like to request a free demo class for my child.',
    },
    image: youngStudent,
    alt: 'Smiling young school student holding notebooks',
    note: 'Meet us before you decide',
  },
  {
    name: 'Sanskar Classes',
    eyebrow: 'NEW · SANSKAR CLASSES',
    title: ['Good habits.', 'Strong values.'],
    subtitle: 'Prayers, Abhang, shlokas and everyday manners for children.',
    lead: 'A gentle introduction to Indian culture and tradition, taught with care.',
    primary: { label: 'Explore Sanskar Classes', href: '#sanskar' },
    secondary: { label: 'Ask on WhatsApp', message: SANSKAR_MESSAGE },
    image: 'images/sanskar/sanskar-main.svg',
    alt: 'Illustration of a lit diya under a marigold garland with a rangoli',
    note: 'Values that stay for life',
  },
];

function Slide({ slide, index, active }) {
  const Title = index === 0 ? 'h1' : 'h2';
  const { primary, secondary } = slide;
  return (
    <div
      className="hero-slide"
      role="group"
      aria-roledescription="slide"
      aria-label={t('Slide {n} of {total}', { n: index + 1, total: slides.length })}
      inert={!active}
    >
      <div className="hero wrap">
        <div>
          <div className="eyebrow"><img src={seal} alt="" />{t(slide.eyebrow)}</div>
          <Title className="hero-title">
            {t(slide.title[0])}
            <br />
            <em>{t(slide.title[1])}</em>
          </Title>
          <p className="hero-subtitle">{t(slide.subtitle)}</p>
          <p className="lead">{t(slide.lead)}</p>
          <div className="hero-actions">
            <a className="btn gold" href={primary.href}>
              {t(primary.label)} <span aria-hidden="true">↗</span>
            </a>
            {secondary.href ? (
              <a className="btn hero-enroll" href={secondary.href}>{t(secondary.label)}</a>
            ) : (
              <a
                className="btn hero-enroll"
                href={whatsappLink(t(secondary.message))}
                target="_blank"
                rel="noreferrer"
              >
                {t(secondary.label)}
              </a>
            )}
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
          <div className="hero-art">
            <img
              className={slide.imageClass}
              src={slide.image}
              alt={t(slide.alt)}
              draggable="false"
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
          </div>
          <div className="hero-note">
            <img src={seal} alt="" />
            <p><b>{t(slide.note)}</b><small>{t('LEARN · THINK · PROGRESS')}</small></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroCarousel() {
  useLang();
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
          if (dragged.current) event.preventDefault();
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
        <button type="button" className="hero-arrow" aria-label={t('Previous slide')} onClick={() => show(index - 1)}>←</button>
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
        <button type="button" className="hero-arrow" aria-label={t('Next slide')} onClick={() => show(index + 1)}>→</button>
        {!reducedMotion && (
          <button
            type="button"
            className={`hero-arrow hero-pause${stopped ? ' is-stopped' : ''}`}
            aria-label={t(stopped ? 'Play slides' : 'Pause slides')}
            onClick={() => setStopped(!stopped)}
          />
        )}
      </div>
    </section>
  );
}
