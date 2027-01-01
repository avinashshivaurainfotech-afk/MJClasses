import { Link } from 'react-router-dom';
import { business } from '../config/site.js';
import { formatNumber, t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';
import { Brand, navLinks } from './Header.jsx';
import Icon from './Icon.jsx';
import { WhatsAppButton } from './ui.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Brand />
          <p>{t('A place where education, confidence and values come together to help every student achieve their potential.')}</p>
        </div>
        <nav aria-label={t('QUICK LINKS')}>
          <b>{t('QUICK LINKS')}</b>
          {navLinks.map(([to, label]) => <Link key={to} to={to}>{t(label)}</Link>)}
          <Link to="/admission">{t('Admission')}</Link>
        </nav>
        <div>
          <b>{t('CONTACT')}</b>
          <a href={`tel:${business.tel}`}>{business.phone}</a>
          <span>{t(business.days)}<br />{t(business.hours)}</span>
          <span>{t(business.address)}</span>
          <a href={business.maps} target="_blank" rel="noreferrer">{t('Get Directions')}</a>
        </div>
        <div>
          <b>{t('FOLLOW US')}</b>
          <a className="btn btn--instagram" href={business.instagram} target="_blank" rel="noreferrer"><Icon name="instagram" /> {t('Instagram')}</a>
          <WhatsAppButton href={whatsappLink()}>WhatsApp</WhatsAppButton>
        </div>
      </div>
      <div className="footer-end">
        <span>© {formatNumber(new Date().getFullYear(), { useGrouping: false })} {t('M J Classes Kharadi. All Rights Reserved.')}</span>
        <span>{t('Made with')} <span role="img" aria-label={t('love')}>❤️</span> {t('by')} <a href="https://www.shivaurainfotech.com/" target="_blank" rel="noreferrer">ShivAura Infotech, Pune</a></span>
      </div>
    </footer>
  );
}
