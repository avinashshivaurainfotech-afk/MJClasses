import { ClassHero, TeachingAndBatch } from '../components/ClassPage.jsx';
import DemoBanner from '../components/DemoBanner.jsx';
import SanskarTopics from '../components/SanskarTopics.jsx';
import { SectionHead, SplitHeading, TickList } from '../components/ui.jsx';
import { SANSKAR } from '../data/bands.js';
import { sanskarApproach, sanskarPhoto, sanskarValues } from '../data/sanskar.js';
import { t } from '../i18n/index.js';

export default function Sanskar() {
  return (
    <div className="kids-page">
      <ClassHero
        course={SANSKAR}
        tone="rose"
        eyebrow="NEW FOR CHILDREN"
        title={['Good habits.', 'Strong values.']}
        intro="Alongside school studies, children learn good habits, respect for elders and the prayers and traditions many families hold dear."
        image={sanskarPhoto.src}
        alt={sanskarPhoto.alt}
      />
      <section className="wrap section">
        <SectionHead eyebrow="SYLLABUS HIGHLIGHTS" title={['Seven things', 'children learn.']}>
          Each topic is taught in small parts, with its meaning, so children enjoy it and remember it.
        </SectionHead>
        <SanskarTopics detailed />
      </section>
      <section className="section section--kids">
        <div className="wrap split">
          <div>
            <div className="eyebrow">{t('FOR PARENTS')}</div>
            <SplitHeading text={['What your child', 'takes home.']} />
          </div>
          <TickList items={sanskarValues} />
        </div>
      </section>
      <TeachingAndBatch course={SANSKAR} approach={sanskarApproach} extra={[['Age group', 'Please ask us']]} />
      <DemoBanner course={SANSKAR} />
    </div>
  );
}
