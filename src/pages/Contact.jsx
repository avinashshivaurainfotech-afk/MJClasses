import Icon from '../components/Icon.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';
import { PageHead, WhatsAppButton } from '../components/ui.jsx';
import { business } from '../config/site.js';
import { t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';

export default function Contact() {
  const openEnquiry = useEnquiry();
  return (
    <>
      <PageHead eyebrow="WE’RE HERE TO HELP" title={['Let’s talk about', 'your next step.']}>
        Get in touch with MJ Classes in Kharadi for course details and admission enquiries.
      </PageHead>
      <section className="wrap section contact">
        <div className="contact-cards">
          <article className="tone-sky">
            <span className="tone-icon"><Icon name="phone" /></span>
            <h2>{t('Speak with us')}</h2>
            <a href={`tel:${business.tel}`}>{business.phone}</a>
          </article>
          <article className="tone-saffron">
            <span className="tone-icon"><Icon name="clock" /></span>
            <h2>{t('Class timings')}</h2>
            <p>{t(business.days)}<br />{t(business.hours)}</p>
          </article>
          <article className="tone-mint contact-wide">
            <span className="tone-icon"><Icon name="pin" /></span>
            <h2>{t('Find us in Kharadi')}</h2>
            <p>{t(business.address)}</p>
            <a href={business.maps} target="_blank" rel="noreferrer">{t('Open Google Maps')}</a>
          </article>
          <div className="contact-wide actions">
            <WhatsAppButton className="btn btn--whatsapp btn--large" href={whatsappLink()}>Chat on WhatsApp</WhatsAppButton>
            <button type="button" className="btn btn--outline btn--large" onClick={() => openEnquiry({ purpose: 'callback' })}>{t('Request a callback')}</button>
          </div>
        </div>
        <iframe className="map" title={t('Map to MJ Classes in Kharadi')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={business.mapEmbed} />
      </section>
    </>
  );
}
