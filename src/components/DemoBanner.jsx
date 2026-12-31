import { t } from '../i18n/index.js';
import { useEnquiry } from './Enquiry.jsx';
import { SplitHeading } from './ui.jsx';

export default function DemoBanner({ course }) {
  const openEnquiry = useEnquiry();
  return (
    <section className="wrap demo-section">
      <div className="demo-banner">
        <div>
          <div className="eyebrow">{t('FREE DEMO CLASS')}</div>
          <SplitHeading text={['See how we teach,', 'before you join.']} />
          <p>{t('Choose a class and send us a message. We’ll confirm a suitable day and time.')}</p>
        </div>
        <div className="actions">
          <button type="button" className="btn btn--primary btn--large" onClick={() => openEnquiry({ purpose: 'demo', course })}>{t('Book a free demo')}</button>
          <button type="button" className="btn btn--outline btn--large" onClick={() => openEnquiry({ purpose: 'callback', course })}>{t('Request a callback')}</button>
        </div>
      </div>
    </section>
  );
}
