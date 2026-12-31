import { useState } from 'react';
import Faq from '../components/Faq.jsx';
import Icon from '../components/Icon.jsx';
import { NumberedSteps, PageHead, SectionHead, WhatsAppButton } from '../components/ui.jsx';
import { business } from '../config/site.js';
import { admissionSteps } from '../data/about.js';
import { boardOptions, classOptions } from '../data/bands.js';
import { t } from '../i18n/index.js';
import { toMobile } from '../lib/phone.js';
import { submitLead } from '../services/leadService.js';
import { whatsappLink } from '../whatsapp.js';

function AdmissionForm() {
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { student, className, board, phone: typed, message } = Object.fromEntries(new FormData(form));
    const phone = toMobile(typed);
    if (!phone) {
      setError('Enter a valid 10-digit mobile number.');
      setResult(null);
      form.elements.phone.focus();
      return;
    }
    setError('');
    setResult(submitLead({ type: 'admission', student: student.trim(), className, board, phone, message: message.trim() }));
  };

  return (
    <form className="form-card" onSubmit={submit}>
      <h2>{t('Admission / free demo form')}</h2>
      <div className="field-row">
        <label className="field">{t('Student name *')}<input name="student" required /></label>
        <label className="field">
          {t('Parent’s phone *')}
          <input name="phone" type="tel" autoComplete="tel" required placeholder={t('10-digit mobile number')} aria-invalid={Boolean(error)} aria-describedby="admission-status" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          {t('Class *')}
          <select name="className" required defaultValue="">
            <option value="" disabled>{t('Select class')}</option>
            {classOptions.map((option) => <option key={option} value={option}>{t(option)}</option>)}
          </select>
        </label>
        <label className="field">
          {t('Board / stream')}
          <select name="board" defaultValue="">
            <option value="">{t('Select board or stream')}</option>
            {boardOptions.map((option) => <option key={option} value={option}>{t(option)}</option>)}
          </select>
        </label>
      </div>
      <label className="field">{t('Message')}<textarea name="message" rows="4" placeholder={t('Anything you’d like us to know?')} /></label>
      <button className="btn btn--whatsapp btn--large btn--wide"><Icon name="whatsapp" /> {t('Continue to WhatsApp')}</button>
      <p className="form-status" id="admission-status" role="status">
        {error && <span className="is-error">{t(error)}</span>}
        {result?.opened && t('WhatsApp opened with your enquiry. Press Send there to contact MJ Classes.')}
        {result && !result.opened && <a href={result.url} target="_blank" rel="noreferrer">{t('Your message is ready. Tap here to open WhatsApp.')}</a>}
      </p>
    </form>
  );
}

export default function Admission() {
  return (
    <>
      <PageHead eyebrow="ADMISSION ENQUIRY" title={['Tell us what you’re', 'looking for.']}>
        Fill in a few details. Your message opens in WhatsApp so you can send it directly to MJ Classes.
      </PageHead>
      <section className="wrap section form-layout">
        <aside className="help-card">
          <h2>{t('Prefer to talk?')}</h2>
          <p>{t(`Call or message us, ${business.days}, ${business.hours}.`)}</p>
          <a className="btn btn--primary" href={`tel:${business.tel}`}><Icon name="phone" /> {business.phone}</a>
          <WhatsAppButton href={whatsappLink()}>Ask on WhatsApp</WhatsAppButton>
          <small>{t('Fees and current batch timings are shared directly so we can confirm the right class for each student.')}</small>
        </aside>
        <AdmissionForm />
      </section>
      <section className="wrap section section--flush">
        <SectionHead eyebrow="WHAT HAPPENS NEXT" title={['Joining MJ Classes,', 'step by step.']} />
        <div className="steps-row"><NumberedSteps items={admissionSteps} /></div>
      </section>
      <section className="wrap section section--flush"><Faq /></section>
    </>
  );
}
