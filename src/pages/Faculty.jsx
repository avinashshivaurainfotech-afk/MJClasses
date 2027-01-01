import { TeacherCard } from '../components/Cards.jsx';
import DemoBanner from '../components/DemoBanner.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';
import { MoreInfo, PageHead } from '../components/ui.jsx';
import { faculty } from '../data/faculty.js';
import { t } from '../i18n/index.js';

export default function Faculty() {
  const openEnquiry = useEnquiry();
  return (
    <>
      <PageHead eyebrow="MEET OUR FACULTY" title={['Guidance shaped', 'by experience.']}>
        Dedicated teaching and personal guidance for every learner.
      </PageHead>
      <section className="wrap section teacher-grid">
        {faculty.map((person, index) => (
          <TeacherCard key={person.name} person={person} index={index} heading="h2" detailed>
            {person.more
              ? <MoreInfo to={person.more} about="About us" />
              : <button type="button" className="btn btn--soft" onClick={() => openEnquiry({ purpose: 'demo' })}>{t('Book a free demo')}</button>}
          </TeacherCard>
        ))}
      </section>
      <DemoBanner />
    </>
  );
}
