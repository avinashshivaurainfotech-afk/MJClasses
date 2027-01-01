// Parts shared by the class pages and the Sanskar Classes page.
import { Link } from 'react-router-dom';
import { business } from '../config/site.js';
import { SANSKAR } from '../data/bands.js';
import { t } from '../i18n/index.js';
import { courseLink } from '../whatsapp.js';
import { useEnquiry } from './Enquiry.jsx';
import { NumberedSteps, SectionHead, SplitHeading, WhatsAppButton } from './ui.jsx';

export function ClassHero({ course, tone, eyebrow, title, intro, tags, image, alt }) {
  const openEnquiry = useEnquiry();
  return (
    <div className={`class-hero tone-${tone}`}>
      <div className="wrap">
        <nav className="breadcrumb" aria-label={t('You are here')}>
          <Link to="/">{t('Home')}</Link><span aria-hidden="true">›</span>
          <Link to="/courses">{t('Courses')}</Link><span aria-hidden="true">›</span>
          <span aria-current="page">{t(course)}</span>
        </nav>
        <div className="split">
          <div>
            <div className="eyebrow">{t(eyebrow)}</div>
            <h1><small className={course === SANSKAR ? 'script' : undefined}>{t(course)}</small>{t(title[0])} <em>{t(title[1])}</em></h1>
            <p className="lead">{t(intro)}</p>
            {tags && <ul className="tags">{tags.map((tag) => <li key={tag}>{t(tag)}</li>)}</ul>}
            <div className="actions">
              <WhatsAppButton className="btn btn--whatsapp btn--large" href={courseLink(course)}>Enquire on WhatsApp</WhatsAppButton>
              <button type="button" className="btn btn--outline btn--large" onClick={() => openEnquiry({ purpose: 'demo', course })}>{t('Book a free demo')}</button>
            </div>
          </div>
          <img className={`class-photo${course === SANSKAR ? ' class-photo--wide' : ''}`} src={image} alt={t(alt)} fetchPriority="high" />
        </div>
      </div>
    </div>
  );
}

export function TeachingAndBatch({ course, approach, extra }) {
  const facts = [
    ['Days', business.days],
    ['Class hours', business.hours],
    ...extra,
    ['Batch time', 'Confirmed for each class; please ask'],
    ['Fees', 'Shared on WhatsApp or by phone'],
  ];
  return (
    <section className="wrap section split split--top">
      <div>
        <SectionHead eyebrow="OUR TEACHING APPROACH" title={['How we', 'teach.']} />
        <NumberedSteps items={approach} />
      </div>
      <aside className="batch-card">
        <SplitHeading text={['Batch', 'information']} />
        <dl>
          {facts.map(([label, value]) => <div key={label}><dt>{t(label)}</dt><dd>{t(value)}</dd></div>)}
        </dl>
        <WhatsAppButton className="btn btn--whatsapp btn--wide" href={courseLink(course)}>Ask about batches and fees</WhatsAppButton>
        <Link className="btn btn--outline btn--wide" to="/admission">{t('Go to the admission form')}</Link>
      </aside>
    </section>
  );
}
