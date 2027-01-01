import { Navigate, useParams } from 'react-router-dom';
import { ClassHero, TeachingAndBatch } from '../components/ClassPage.jsx';
import DemoBanner from '../components/DemoBanner.jsx';
import Icon from '../components/Icon.jsx';
import { MoreInfo, Reveal, SectionHead } from '../components/ui.jsx';
import { bands, SANSKAR } from '../data/bands.js';
import { t } from '../i18n/index.js';
import NotFound from './NotFound.jsx';

export default function CourseDetail() {
  const { slug } = useParams();
  // Sanskar Classes has its own, longer page; this keeps both addresses working.
  if (slug === 'sanskar-classes') return <Navigate to="/sanskar-classes" replace />;
  const band = bands.find((item) => item.slug === slug);
  if (!band) return <NotFound />;

  const others = [
    ...bands.filter((item) => item !== band).map((item) => ({ name: item.name, to: `/courses/${item.slug}`, tone: item.tone })),
    { name: SANSKAR, to: '/sanskar-classes', tone: 'rose' },
  ];

  return (
    <>
      <ClassHero course={band.name} tone={band.tone} eyebrow={band.stage} title={band.title} intro={band.intro} tags={band.tags} image={band.image} alt={band.alt} />
      <section className="wrap section">
        <SectionHead eyebrow="SYLLABUS HIGHLIGHTS" title={['What students', 'learn.']}>
          These are the usual board subjects at this stage. Please confirm the subjects in the current batch with us.
        </SectionHead>
        <div className="subject-grid">
          {band.subjects.map(({ icon, name, detail, stream }, index) => (
            <Reveal as="article" className={`subject-card tone-${band.tone}`} key={name} delay={(index % 3) * 0.06}>
              <span className="tone-icon"><Icon name={icon} /></span>
              <div>
                {stream && <small>{t(stream)}</small>}
                <h3>{t(name)}</h3>
                <p>{t(detail)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <TeachingAndBatch
        course={band.name}
        approach={band.approach}
        extra={[[band.slug === 'classes-11-12' ? 'Streams' : 'Boards', band.slug === 'classes-11-12' ? 'Science and Commerce' : 'SSC, CBSE & ICSE']]}
      />
      <DemoBanner course={band.name} />
      <section className="wrap section">
        <SectionHead eyebrow="KEEP EXPLORING" title={['Other', 'classes.']} />
        <div className="other-grid">
          {others.map(({ name, to, tone }) => (
            <article className={`tone-${tone}`} key={name}><h3>{t(name)}</h3><MoreInfo to={to} about={name} /></article>
          ))}
        </div>
      </section>
    </>
  );
}
