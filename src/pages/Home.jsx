import { Link } from 'react-router-dom';
import { BandCard, CourseCard, TeacherCard } from '../components/Cards.jsx';
import DemoBanner from '../components/DemoBanner.jsx';
import Faq from '../components/Faq.jsx';
import HeroCarousel from '../components/HeroCarousel.jsx';
import Icon from '../components/Icon.jsx';
import SanskarTopics from '../components/SanskarTopics.jsx';
import Stats from '../components/Stats.jsx';
import { MoreInfo, Reveal, SectionHead, SplitHeading, TickList, WhatsAppButton } from '../components/ui.jsx';
import { principles } from '../data/about.js';
import { bands, SANSKAR } from '../data/bands.js';
import { courses } from '../data/courses.js';
import { faculty } from '../data/faculty.js';
import { sanskarPhoto, sanskarValues } from '../data/sanskar.js';
import { t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';

export default function Home() {
  return (
    <div className="home">
      <HeroCarousel />
      <Stats />

      <section className="wrap section">
        <SectionHead eyebrow="FIND YOUR NEXT STEP" title={['Choose your', 'class.']}>
          Pick your child’s class to see subjects, batches and how we teach.
        </SectionHead>
        <div className="band-grid">
          {bands.map((band, index) => <BandCard key={band.slug} band={band} index={index} />)}
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap">
          <SectionHead eyebrow="OUR PROGRAMMES" title={['School and junior college,', 'by board and stream.']} />
          <div className="course-grid">
            {courses.filter((course) => course.featured).map((course, index) => <CourseCard key={course.name} course={course} index={index} />)}
          </div>
          <p className="section-more"><Link className="btn btn--outline" to="/courses">{t('View all courses')} <Icon name="arrow" /></Link></p>
        </div>
      </section>

      <section className="section section--kids">
        <div className="wrap">
          <div className="split split--photo">
            <Reveal className="photo-frame sanskar-photo"><img src={sanskarPhoto.src} alt={t(sanskarPhoto.alt)} width="1600" height="901" loading="lazy" /></Reveal>
            <div>
              <div className="eyebrow">{t('NEW FOR CHILDREN')}</div>
              <SplitHeading className="script-first" text={['Sanskar Classes:', 'values for life.']} />
              <p>{t('Alongside school studies, children learn good habits, respect for elders and the prayers and traditions many families hold dear.')}</p>
              <TickList items={sanskarValues} />
              <div className="actions">
                <MoreInfo to="/sanskar-classes" about={SANSKAR} className="btn btn--primary" />
                <WhatsAppButton href={whatsappLink('sanskar')}>Ask on WhatsApp</WhatsAppButton>
              </div>
            </div>
          </div>
          <h3 className="topic-heading">{t('What children learn')}</h3>
          <SanskarTopics />
        </div>
      </section>

      <section className="wrap section">
        <SectionHead eyebrow="THE MJ APPROACH" title={['Good learning starts with', 'being understood.']} />
        <div className="principles">
          {principles.map(({ icon, title, detail, tone }, index) => (
            <Reveal as="article" lift className={`tone-${tone}`} key={title} delay={index * 0.07}>
              <span className="tone-icon"><Icon name={icon} /></span>
              <h3>{t(title)}</h3>
              <p>{t(detail)}</p>
            </Reveal>
          ))}
        </div>
        <h3 className="topic-heading">{t('Meet our teachers')}</h3>
        <div className="teacher-grid">
          {faculty.map((person, index) => (
            <TeacherCard key={person.name} person={person} index={index}>
              <MoreInfo to="/faculty" about={person.name} />
            </TeacherCard>
          ))}
        </div>
      </section>

      <DemoBanner />
      <section className="wrap section"><Faq /></section>
    </div>
  );
}
