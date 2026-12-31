import { Link } from 'react-router-dom';
import { business } from '../config/site.js';
import { t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';
import { useEnquiry } from './Enquiry.jsx';
import Icon from './Icon.jsx';

/** The WhatsApp button on every page, and the action bar at the bottom of phones. */
export default function FloatingActions() {
  const openEnquiry = useEnquiry();
  return (
    <>
      <aside aria-label="WhatsApp">
        <a className="whatsapp-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label={t('Chat with MJ Classes on WhatsApp')} title={t('Chat with MJ Classes on WhatsApp')}>
          <Icon name="whatsapp" />
        </a>
      </aside>
      <nav className="action-bar" aria-label={t('Quick contact')}>
        <a href={`tel:${business.tel}`}><Icon name="phone" />{t('Call')}</a>
        <button type="button" onClick={() => openEnquiry({ purpose: 'demo' })}>{t('Free demo')}</button>
        <Link className="is-primary" to="/admission">{t('Enroll now')}</Link>
      </nav>
    </>
  );
}
