import DemoBanner from '../components/DemoBanner.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';
import { MoreInfo, PageHead, Reveal } from '../components/ui.jsx';
import { faculty } from '../data/faculty.js';
import { t } from '../i18n/index.js';

export default function Faculty() {
  const openEnquiry = useEnquiry();
  return (
    <>
      <PageHead eyebrow="MEET OUR FACULTY" title={['Guidance shaped', 'by experience.']}>
        Dedicated teaching and personal guidance for every learner.
      </PageHead>
      <section className="wrap section faculty-grid">
        {faculty.map((person, index) => (
          <Reveal as="article" lift className="faculty-card" key={person.name} delay={index * 0.08}>
            <div className="photo-frame photo-frame--portrait"><img src={person.photo} alt={t(person.alt)} width="1103" height="1426" /></div>
            <div className="faculty-copy">
              <div className="eyebrow">{t(person.role)}</div>
              <h2>{t(person.name)}</h2>
              <p className="badge">{t(person.highlight)}</p>
              <p>{t(person.bio)}</p>
              {person.quote && <blockquote>{t(person.quote)}</blockquote>}
              {person.subjects && <ul className="tags tone-sky">{person.subjects.map((subject) => <li key={subject}>{t(subject)}</li>)}</ul>}
              {person.more
                ? <MoreInfo to={person.more} about="About us" />
                : <button type="button" className="btn btn--soft" onClick={() => openEnquiry({ purpose: 'demo' })}>{t('Book a free demo')}</button>}
            </div>
          </Reveal>
        ))}
      </section>
      <DemoBanner />
    </>
  );
}
