import DemoBanner from '../components/DemoBanner.jsx';
import { MoreInfo, NumberedSteps, PageHead, Reveal, SplitHeading, TickList } from '../components/ui.jsx';
import { missionPoints, story } from '../data/about.js';
import { SANSKAR } from '../data/bands.js';
import { founder } from '../data/faculty.js';
import { t } from '../i18n/index.js';

export default function About() {
  return (
    <>
      <PageHead eyebrow="ABOUT MJ CLASSES · KHARADI" title={['Learning with care.', 'Growing with purpose.']}>
        Academic guidance for SSC, CBSE & ICSE students, and cultural learning, to help everyone grow with knowledge, confidence and character.
      </PageHead>
      <section className="wrap section about-cards">
        <Reveal as="article" className="tone-sky">
          <div className="eyebrow">{t('OUR VISION')}</div>
          <SplitHeading text={['Discover potential.', 'Fulfil every dream.']} />
          <p>{t('To be a trusted centre of learning where every student discovers their potential and grows into a knowledgeable, confident and responsible person.')}</p>
        </Reveal>
        <Reveal as="article" className="tone-saffron" delay={0.07}>
          <div className="eyebrow">{t('OUR MISSION')}</div>
          <SplitHeading text={['Education that builds', 'character.']} />
          <TickList items={missionPoints} />
        </Reveal>
      </section>
      <section className="wrap section section--flush about-story">
        <aside className="person-card">
          <img src={founder.photo} alt={t(founder.alt)} width="1103" height="1426" />
          <div><strong>{t(founder.name)}</strong><span>{t(founder.role)}</span><b>{t(founder.highlight)}</b></div>
        </aside>
        <div>
          <div className="eyebrow">{t('OUR STORY')}</div>
          <SplitHeading text={['A belief in every', 'child’s potential.']} />
          <blockquote>{t(founder.quote)}</blockquote>
          <NumberedSteps items={story} />
          <MoreInfo to="/sanskar-classes" about={SANSKAR} />
        </div>
      </section>
      <DemoBanner />
    </>
  );
}
