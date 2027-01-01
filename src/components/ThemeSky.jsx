// The animated sky behind every page: clouds, sun and rainbow by day, stars, mist and moon by night.
// Decoration only. ThemeSky.css switches between the two from data-theme on <html>.
import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import './ThemeSky.css';

const RAINBOW = ['#ff9aa8', '#ffc58f', '#ffe89a', '#a9e6b8', '#9fd2fb', '#c9b6f7'];
const RAYS = Array.from({ length: 12 }, (_, index) => index * 30);

/** Evenly spread but irregular positions, the same on every visit. */
const scatter = (count, offset) => Array.from({ length: count }, (_, index) => ({
  x: ((index + offset) * 61.803) % 100,
  y: ((index + offset) * 37.79) % 100,
  size: 1 + ((index * 7) % 5) * 0.35,
}));
// Two fields of small stars that brighten in turn, and single stars that twinkle one by one.
const starFields = [scatter(36, 3), scatter(36, 47)];
const twinklingStars = scatter(26, 120).map((star, index) => (index % 5 === 0
  // The few bright ones stay high up, away from most of the text.
  ? { x: star.x, y: star.y * 0.5, size: 3.6, bright: true }
  : { ...star, size: star.size + 1.2 }));

function Cloud() {
  return (
    <svg className="sky-cloud" viewBox="0 -10 220 106">
      <path d="M48 92a34 34 0 0 1-4-68 44 44 0 0 1 80-8 33 33 0 0 1 48 22 28 28 0 0 1 4 54Z" />
    </svg>
  );
}

export default function ThemeSky({ path }) {
  const [scrolled, setScrolled] = useState(false);

  // Past the first screen there is text everywhere, so the sky steps back.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // These pages have a large photo at the top right, which the sun and moon must stay clear of.
  const hasPhoto = path === '/' || path === '/sanskar-classes' || path.startsWith('/courses/');
  const level = { '/': 'vivid', '/sanskar-classes': 'bright' }[path] ?? 'soft';

  return (
    <div className="sky" data-level={level} data-photo={hasPhoto || undefined} data-scrolled={scrolled || undefined} aria-hidden="true">
      <div className="sky-fixed">
        <div className="sky-day">
          <Cloud /><Cloud /><Cloud /><Cloud /><Cloud />
        </div>
        <div className="sky-night">
          <div className="sky-aurora" />
          {starFields.map((stars) => (
            <svg className="sky-stars" key={stars[0].x}>
              {stars.map(({ x, y, size }) => <circle key={x} cx={`${x}%`} cy={`${y}%`} r={size / 2} opacity={0.4 + size / 5} />)}
            </svg>
          ))}
          {twinklingStars.map(({ x, y, size, bright }, index) => (
            <i
              className={`sky-star${bright ? ' sky-star--bright' : ''}`}
              key={x}
              style={{ left: `${x}%`, top: `${y}%`, '--size': `${size}px`, '--time': `${1.8 + ((index * 5) % 7) * 0.35}s`, '--wait': `${-index * 0.83}s` }}
            />
          ))}
          <div className="sky-mist"><Cloud /><Cloud /><Cloud /></div>
          <b className="sky-shooting-star" />
          <b className="sky-shooting-star" />
        </div>
      </div>
      {/* These scroll away with the top of the page, so text never passes over the sun or moon. */}
      <div className="sky-top">
        <div className="sky-day">
          <svg className="sky-rainbow" viewBox="0 0 400 200">
            {RAINBOW.map((color, index) => <circle key={color} cx="200" cy="200" r={194 - index * 7} stroke={color} />)}
          </svg>
          <div className="sky-sun">
            <svg viewBox="-50 -50 100 100">
              {RAYS.map((angle) => <path key={angle} d="M-2.600 -29 0 -46 2.600 -29Z" transform={`rotate(${angle})`} />)}
            </svg>
          </div>
        </div>
        <div className="sky-night"><div className="sky-moon"><Icon name="moon" /></div></div>
      </div>
    </div>
  );
}
