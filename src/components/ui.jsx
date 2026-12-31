// Small building blocks shared by the pages.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { t } from '../i18n/index.js';
import Icon from './Icon.jsx';

/** Fades a block in the first time it is scrolled to. With `lift`, it also rises a little on hover. */
export function Reveal({ as = 'div', delay = 0, lift = false, ...props }) {
  const Tag = motion[as];
  const [shown, setShown] = useState(false);
  const reducedMotion = useReducedMotion();
  return (
    <Tag
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={lift && !reducedMotion ? { y: -6 } : undefined}
      onAnimationComplete={() => setShown(true)}
      transition={shown ? { duration: 0.22, ease: 'easeOut' } : { duration: 0.45, ease: 'easeOut', delay }}
      {...props}
    />
  );
}

/** A heading in two parts, with the second part in the accent colour. */
export function SplitHeading({ as: Tag = 'h2', text: [first, second], ...props }) {
  return <Tag {...props}>{t(first)} <em>{t(second)}</em></Tag>;
}

export function PageHead({ eyebrow, title, children }) {
  return (
    <div className="page-head">
      <div className="wrap">
        <div className="eyebrow">{t(eyebrow)}</div>
        <SplitHeading as="h1" text={title} />
        <p>{t(children)}</p>
      </div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, children, id }) {
  return (
    <div className="section-head">
      <div className="eyebrow">{t(eyebrow)}</div>
      <SplitHeading text={title} id={id} />
      {children && <p>{t(children)}</p>}
    </div>
  );
}

/** "More info", with the subject added for screen readers. */
export function MoreInfo({ to, about, className = 'btn btn--soft' }) {
  return (
    <Link className={className} to={to} aria-label={`${t('More info')}: ${t(about)}`}>
      {t('More info')} <Icon name="arrow" />
    </Link>
  );
}

export function WhatsAppButton({ href, children, className = 'btn btn--whatsapp' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      <Icon name="whatsapp" /> {t(children)}
    </a>
  );
}

export function TickList({ items }) {
  return (
    <ul className="tick-list">
      {items.map((item) => <li key={item}><Icon name="tick" />{t(item)}</li>)}
    </ul>
  );
}

export function NumberedSteps({ items }) {
  return (
    <ol className="steps">
      {items.map(([title, detail]) => (
        <li key={title}><h3>{t(title)}</h3><p>{t(detail)}</p></li>
      ))}
    </ol>
  );
}
