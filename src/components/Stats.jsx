import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { stats } from '../data/stats.js';
import { formatNumber, t } from '../i18n/index.js';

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
  return (
    <section className="wrap stats" aria-label={t('MJ Classes in numbers')}>
      <ul>
        {visibleStats.map((stat) => (
          <li key={stat.label}>
            <Counter value={stat.value} suffix={stat.suffix} />
            <strong>{t(stat.label)}</strong>
            <small>{stat.confirmed ? t(stat.detail) : stat.detail}</small>
            {!stat.confirmed && <mark>To verify</mark>}
          </li>
        ))}
      </ul>
    </section>
  );
}
