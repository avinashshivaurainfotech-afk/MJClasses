import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { formatNumber, t, useLang } from '../i18n/index.js';

// Every confirmed figure comes from facts already published on this site.
// Unconfirmed ones show only in `npm run dev`, with a "to verify" tag. To publish
// one, get the real figure from MJ Classes, replace the value and set confirmed.
const stats = [
  { value: 12, label: 'Class levels', detail: 'Class 1 to 12th', confirmed: true },
  { value: 2, label: 'School boards', detail: 'SSC and CBSE', confirmed: true },
  { value: 2, label: 'Junior college streams', detail: 'Science and Commerce', confirmed: true },
  { value: 6, label: 'Days open a week', detail: 'Monday to Saturday', confirmed: true },
  { value: 100, suffix: '+', label: 'Students taught', detail: 'PLACEHOLDER', confirmed: false },
  { value: 5, suffix: '+', label: 'Years of teaching', detail: 'PLACEHOLDER', confirmed: false },
];
const visibleStats = stats.filter((stat) => stat.confirmed || import.meta.env.DEV);

function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) return undefined;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reducedMotion, value]);

  return (
    <b ref={ref}>
      <span aria-hidden="true">{formatNumber(reducedMotion ? value : count)}{suffix}</span>
      <span className="visually-hidden">{formatNumber(value)}{suffix}</span>
    </b>
  );
}

export default function Stats() {
  useLang();
  return (
    <section className="counters" aria-label={t('MJ Classes in numbers')}>
      <ul className="wrap counters-grid">
        {visibleStats.map((stat) => (
          <li key={stat.label}>
            <Counter value={stat.value} suffix={stat.suffix} />
            <strong>{t(stat.label)}</strong>
            <small>{t(stat.detail)}</small>
            {!stat.confirmed && <mark>To verify</mark>}
          </li>
        ))}
      </ul>
    </section>
  );
}
