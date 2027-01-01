import { t } from '../i18n/index.js';
import { courseLink } from '../whatsapp.js';
import Icon from './Icon.jsx';
import { MoreInfo, Reveal, WhatsAppButton } from './ui.jsx';

export function BandCard({ band, index }) {
  return (
    <Reveal as="article" lift className={`band-card tone-${band.tone}`} delay={index * 0.07}>
      <div className="band-photo">
        <img src={band.image} alt={t(band.alt)} width="800" height="500" loading="lazy" />
        <span>{t(band.stage)}</span>
      </div>
      <div className="band-copy">
        <h3>{t(band.label)}</h3>
        <ul className="tags">{band.tags.map((tag) => <li key={tag}>{t(tag)}</li>)}</ul>
        <p>{t(band.summary)}</p>
        <MoreInfo to={`/courses/${band.slug}`} about={band.name} className="btn btn--tone" />
      </div>
    </Reveal>
  );
}

export function CourseCard({ course, index }) {
  return (
    <Reveal as="article" lift className={`course-card tone-${course.tone}`} delay={(index % 4) * 0.06}>
      <div className="course-top"><span className="tone-icon"><Icon name={course.icon} /></span><small>{t(course.category)}</small></div>
      <h3>{t(course.name)}</h3>
      <p>{t(course.description)}</p>
      <div className="card-actions">
        <MoreInfo to={course.to} about={course.name} />
        <WhatsAppButton className="btn btn--whatsapp-soft" href={courseLink(course.name)}>Enquire</WhatsAppButton>
      </div>
    </Reveal>
  );
}

/** A teacher. `heading` is the level of the name; `children` is the button at the foot of the card. */
export function TeacherCard({ person, index, heading: Heading = 'h3', detailed = false, children }) {
  return (
    <Reveal as="article" lift className="teacher-card" delay={index * 0.07}>
      <div className={`photo-frame photo-frame--portrait${person.closeUp ? ' is-close-up' : ''}`}>
        <img src={person.photo} alt={t(person.alt)} width="1103" height="1426" loading={detailed ? undefined : 'lazy'} />
        {person.award && <p className="award"><Icon name="medal" />{t(person.award)}</p>}
      </div>
      <div className="teacher-copy">
        <div className="eyebrow">{t(person.role)}</div>
        <Heading className="teacher-name">{t(person.name)}</Heading>
        {person.qualifications && <p className="qualifications">{t(person.qualifications)}</p>}
        <p className="badge">{t(person.highlight)}</p>
        {(detailed || !person.quote) && <p>{t(person.bio)}</p>}
        {person.quote && <blockquote>{t(person.quote)}</blockquote>}
        {detailed && person.subjects && <ul className="tags tone-sky">{person.subjects.map((subject) => <li key={subject}>{t(subject)}</li>)}</ul>}
        {children}
      </div>
    </Reveal>
  );
}
