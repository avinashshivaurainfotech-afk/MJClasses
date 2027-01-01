import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import seal from '../../assets/mj-classes-seal-small.webp';
import { business } from '../config/site.js';
import { getLang, setLang, t } from '../i18n/index.js';
import { toggleTheme, useTheme } from '../lib/theme.js';
import AudioToggle from './AudioToggle.jsx';
import Icon from './Icon.jsx';

export const navLinks = [
  ['/', 'Home'],
  ['/about', 'About us'],
  ['/courses', 'Courses'],
  ['/sanskar-classes', 'Sanskar Classes'],
  ['/faculty', 'Faculty'],
  ['/contact', 'Contact'],
];

export function Brand() {
  return (
    <Link className="brand" to="/">
      <img src={seal} alt="" width="50" height="50" />
      <span><b>MJ CLASSES</b><small>{t('Kharadi, Maharashtra')}</small></span>
    </Link>
  );
}

function TickerGroup({ copy = false }) {
  return (
    <div className="ticker-group" aria-hidden={copy || undefined}>
      <span>{t('LEARN · THINK · PROGRESS')}</span>
      <span>{t(`Admissions Open ${business.session}`)}</span>
      <span>{t(business.days)} · {t(business.hours)}</span>
      <a href={`tel:${business.tel}`} tabIndex={copy ? -1 : undefined}>{t('Call')} {business.phone}</a>
      <span>{t('Kharadi, Pune')}</span>
    </div>
  );
}

function LanguageSwitch() {
  return (
    <div className="language-switch" role="group" aria-label={t('Select language')}>
      {[['en', 'EN'], ['mr', 'मराठी']].map(([code, label]) => (
        <button type="button" key={code} lang={code} aria-pressed={getLang() === code} onClick={() => setLang(code)}>{label}</button>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const dark = useTheme() === 'dark';
  const label = t(dark ? 'Switch to light mode' : 'Switch to dark mode');
  return (
    <button type="button" className="icon-btn theme-toggle" aria-label={label} title={label} onClick={toggleTheme}>
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  );
}

export default function Header() {
  const { key } = useLocation();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const menuRef = useRef(null);

  // Every navigation closes the menu, including a tap on the page that is already open.
  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => { if (!headerRef.current.contains(event.target)) setOpen(false); };
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuRef.current.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <div className="top-strip" role="region" aria-label={t('Contact and class schedule')}>
        {/* The second group repeats the first so the strip can loop without a gap. */}
        <div className="ticker"><div className="ticker-track"><TickerGroup /><TickerGroup copy /></div></div>
        <AudioToggle className="audio-toggle--strip" />
      </div>
      <header className="header" ref={headerRef}>
        <div className="header-inner">
          <Brand />
          <nav id="nav" className={open ? 'is-open' : undefined} aria-label={t('Main navigation')}>
            {navLinks.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{t(label)}</NavLink>)}
            <Link className="btn btn--primary" to="/admission">{t('Enroll now')}</Link>
          </nav>
          <div className="header-tools">
            <LanguageSwitch />
            <AudioToggle className="audio-toggle--header" />
            <ThemeToggle />
            <button
              type="button"
              className="icon-btn menu"
              ref={menuRef}
              aria-label={t(open ? 'Close navigation' : 'Open navigation')}
              aria-expanded={open}
              aria-controls="nav"
              onClick={() => setOpen(!open)}
            >
              <span className="menu-bars" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
