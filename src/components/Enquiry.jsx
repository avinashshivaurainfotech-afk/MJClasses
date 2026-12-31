// The quick enquiry window. Any button can open it with useEnquiry(), for example
// openEnquiry({ purpose: 'demo', course: 'Classes 5–10' }).
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { enquiryChoices, SANSKAR } from '../data/bands.js';
import { t } from '../i18n/index.js';
import { toMobile } from '../lib/phone.js';
import { submitLead } from '../services/leadService.js';
import Icon from './Icon.jsx';

const EnquiryContext = createContext(() => {});
export const useEnquiry = () => useContext(EnquiryContext);

const purposes = [
  { value: 'demo', label: 'Free demo class' },
  { value: 'course', label: 'Fees and timings' },
  { value: 'callback', label: 'Call me back' },
];

function EnquiryForm({ initial, onDone }) {
  const [purpose, setPurpose] = useState(initial.purpose ?? 'demo');
  const [error, setError] = useState('');
  const [blockedUrl, setBlockedUrl] = useState('');

  const submit = (event) => {
    event.preventDefault();
    const { course, name = '', phone: typed = '' } = Object.fromEntries(new FormData(event.currentTarget));
    const phone = toMobile(typed);
    if (purpose === 'callback' && !phone) {
      setError('Enter a valid 10-digit mobile number.');
      event.currentTarget.elements.phone.focus();
      return;
    }
    const type = purpose === 'course' && course === SANSKAR ? 'sanskar' : purpose;
    const { url, opened } = submitLead(
      purpose === 'callback' ? { type, course, name: name.trim(), phone } : { type, course },
    );
    if (opened) onDone();
    else setBlockedUrl(url);
  };

  return (
    <form className="enquiry" onSubmit={submit}>
      <fieldset>
        <legend>{t('1. Choose your child’s class')}</legend>
        <div className="choice-grid">
          {enquiryChoices.map(({ name, details, tone }) => (
            <label className={`choice tone-${tone}`} key={name}>
              <input type="radio" name="course" value={name} defaultChecked={initial.course === name} required />
              <span><b>{t(name)}</b><small>{details.map((detail) => t(detail)).join(' · ')}</small></span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{t('2. What would you like?')}</legend>
        <div className="purpose-row">
          {purposes.map(({ value, label }) => (
            <label className="purpose" key={value}>
              <input type="radio" name="purpose" value={value} checked={purpose === value} onChange={() => setPurpose(value)} />
              <span>{t(label)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {purpose === 'callback' && (
        <div className="field-row">
          <label className="field">{t('Your name')}<input name="name" required autoComplete="name" /></label>
          <label className="field">
            {t('Mobile number')}
            <input name="phone" type="tel" required autoComplete="tel" placeholder={t('10-digit mobile number')} aria-invalid={Boolean(error)} aria-describedby="enquiry-status" />
          </label>
        </div>
      )}
      <button className="btn btn--whatsapp btn--wide"><Icon name="whatsapp" /> {t('Continue to WhatsApp')}</button>
      <p className="form-status" id="enquiry-status" role="status">
        {error && <span className="is-error">{t(error)}</span>}
        {blockedUrl
          ? <a href={blockedUrl} target="_blank" rel="noreferrer">{t('Your message is ready. Tap here to open WhatsApp.')}</a>
          : !error && t('WhatsApp opens with your message ready. Just press Send.')}
      </p>
    </form>
  );
}

export function EnquiryProvider({ children }) {
  const dialogRef = useRef(null);
  const [request, setRequest] = useState(null);
  const open = useCallback((details = {}) => setRequest(details), []);
  const close = () => {
    dialogRef.current.close();
    setRequest(null);
  };

  useEffect(() => {
    if (!request || dialogRef.current.open) return;
    dialogRef.current.showModal();
    // Start on the window itself, so no button looks already chosen.
    dialogRef.current.focus();
  }, [request]);

  return (
    <EnquiryContext value={open}>
      {children}
      <dialog
        className="modal"
        ref={dialogRef}
        tabIndex={-1}
        aria-labelledby="enquiry-title"
        // The browser sends this a moment late, when the window may already be open again.
        onClose={() => !dialogRef.current.open && setRequest(null)}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {request && (
          <div className="modal-body">
            <button type="button" className="icon-btn modal-close" aria-label={t('Close')} onClick={close}>×</button>
            <div className="eyebrow">{t('QUICK ENQUIRY')}</div>
            <h2 id="enquiry-title">{t('Ask us in two taps')}</h2>
            <EnquiryForm initial={request} onDone={close} />
          </div>
        )}
      </dialog>
    </EnquiryContext>
  );
}
