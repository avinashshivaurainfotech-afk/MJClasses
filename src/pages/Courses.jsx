import { useState } from 'react';
import { motion } from 'framer-motion';
import { CourseCard } from '../components/Cards.jsx';
import DemoBanner from '../components/DemoBanner.jsx';
import { PageHead } from '../components/ui.jsx';
import { courseFilters, courses } from '../data/courses.js';
import { t } from '../i18n/index.js';

export default function Courses() {
  const [filter, setFilter] = useState('All');
  const shown = courses.filter((course) => filter === 'All' || course.tags.includes(filter));
  return (
    <>
      <PageHead eyebrow="ACADEMIC PROGRAMMES" title={['Find your next', 'learning step.']}>
        Choose a board or stream, then open a card for subjects, batches and how we teach.
      </PageHead>
      <section className="wrap section">
        <h2 className="visually-hidden">{t('All courses')}</h2>
        <div className="filters" role="group" aria-label={t('Filter courses')}>
          {courseFilters.map((name) => (
            <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {filter === name && <motion.span className="filter-pill" layoutId="filter-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
              <span>{t(name)}</span>
            </button>
          ))}
        </div>
        <div className="course-grid" aria-live="polite">
          {shown.map((course, index) => <CourseCard key={course.name} course={course} index={index} />)}
        </div>
        <p className="fine">{t('Fees, batch times and subjects are confirmed directly by MJ Classes for each class.')}</p>
      </section>
      <DemoBanner />
    </>
  );
}
