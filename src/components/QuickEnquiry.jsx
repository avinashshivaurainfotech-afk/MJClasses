import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { t, useLang } from '../i18n/index.js';
import { business } from '../config/site.js';
import { openWhatsApp, whatsappLink } from '../whatsapp.js';

const DISMISSED_KEY = 'mjclasses-quick-enquiry-closed';
const SHOW_AFTER_PX = 480;
const courses = ['Classes 1–10 SSC', 'Classes 1–10 CBSE', '11th–12th Science', '11th–12th Commerce', 'Sanskar Classes'];

/** Ten digits, allowing a pasted +91 or leading 0. */
function toMobile(value) {
  const digits = value.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
  return /^\d{10}$/.test(digits) ? digits : null;
}

function readDismissed() {
  try {
    return sessionStorage.getItem(DISMISSED_KEY) === 'true';
  } catch {
    return false;
  }
}

// The admission page already is the full form, so the strip stays out of its way.
const isFormPage = () => window.location.hash === '#admission';

function CallbackStrip() {
  const [dismissed, setDismissed] = useState(readDismissed);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER_PX && !isFormPage());
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  const shown = visible && !dismissed;
  useEffect(() => {
    document.body.classList.toggle('has-callback-strip', shown);
    return () => document.body.classList.remove('has-callback-strip');
  }, [shown]);

  const submit = (event) => {
    event.preventDefault();
    const { name, mobile, course } = Object.fromEntries(new FormData(event.currentTarget));
    const number = toMobile(mobile);
    if (!number) {
      setError('Enter a valid 10-digit mobile number.');
      event.currentTarget.elements.mobile.focus();
      return;
    }
    setError('');
    openWhatsApp([
      t('Hello MJ Classes, please call me back.'),
      t('Name: {value}', { value: name.trim() }),
      t('Mobile: {value}', { value: number }),
      t('Course: {value}', { value: t(course) }),
    ].join('\n'));
  };

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISSED_KEY, 'true');
    } catch {
      // It still closes for this page view.
    }
  };

  return (
    <AnimatePresence>
      {shown && (
        <motion.aside
          className="callback-strip"
          aria-label={t('Quick enquiry')}
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '110%' }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        >
          <form className="callback-inner" onSubmit={submit}>
            <div className="callback-copy">
              <b>{t('We’ll call you back')}</b>
              <small role="status" className={error ? 'is-error' : undefined}>{t(error || 'Sent through WhatsApp')}</small>
            </div>
            <input name="name" required autoComplete="name" aria-label={t('Your name')} placeholder={t('Your name')} />
            <input
              name="mobile"
              type="tel"
              required
              autoComplete="tel"
              aria-label={t('Mobile number')}
              aria-invalid={Boolean(error)}
              placeholder={t('10-digit mobile number')}
            />
            <select name="course" required defaultValue="" aria-label={t('Course')}>
              <option value="" disabled>{t('Choose a course')}</option>
              {courses.map((course) => <option key={course} value={course}>{t(course)}</option>)}
            </select>
            <button className="btn gold">{t('Request a callback')}</button>
            <button type="button" className="callback-close" aria-label={t('Close quick enquiry')} onClick={dismiss}>×</button>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export default function QuickEnquiry() {
  useLang();
  return (
    <>
      <CallbackStrip />
      <nav className="action-bar" aria-label={t('Quick contact')}>
        <a href={`tel:${business.tel}`}>{t('Call')}</a>
        <a
          className="action-bar-whatsapp"
          href={whatsappLink(t('Hello MJ Classes, I would like to know more about your courses and admission process.'))}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
        <a className="action-bar-enquire" href="#admission">{t('Enquire')}</a>
      </nav>
    </>
  );
}
