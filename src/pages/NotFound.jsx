import { Link } from 'react-router-dom';
import { PageHead } from '../components/ui.jsx';
import { t } from '../i18n/index.js';

export default function NotFound() {
  return (
    <>
      <PageHead eyebrow="PAGE NOT FOUND" title={['This page', 'isn’t here.']}>
        The address may have changed. These links will help you find your way.
      </PageHead>
      <div className="wrap section actions">
        <Link className="btn btn--primary btn--large" to="/">{t('Go to Home')}</Link>
        <Link className="btn btn--outline btn--large" to="/courses">{t('View all courses')}</Link>
      </div>
    </>
  );
}
