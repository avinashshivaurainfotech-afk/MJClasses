import { SANSKAR } from '../data/bands.js';
import { sanskarTopics } from '../data/sanskar.js';
import { getLang, t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';
import { useEnquiry } from './Enquiry.jsx';
import Icon from './Icon.jsx';
import { Reveal, WhatsAppButton } from './ui.jsx';

/** The eighth card: it completes the grid and invites parents to a demo class. */
function TrialCard({ detailed }) {
  const openEnquiry = useEnquiry();
  return (
    <Reveal as="article" lift className="topic-card trial-card" delay={0.18}>
      <span className="tone-icon"><Icon name="star" /></span>
      <h3><span className="script">{t('Join Sanskar Classes')}</span> <em>{t('Book a Free Trial')}</em></h3>
      {detailed && <p>{t('See a free demo class with your child before you decide.')}</p>}
      <div className="card-actions">
        <button type="button" className="btn btn--primary" onClick={() => openEnquiry({ purpose: 'demo', course: SANSKAR })}>{t('Book a free demo')}</button>
        {detailed && <WhatsAppButton href={whatsappLink('sanskar')}>Ask on WhatsApp</WhatsAppButton>}
      </div>
    </Reveal>
  );
}

/** Topic cards. The home page shows picture and name; the Sanskar page adds the details. */
export default function SanskarTopics({ detailed = false }) {
  return (
    <div className={`topic-grid${detailed ? ' topic-grid--detailed' : ''}`}>
      {sanskarTopics.map((topic, index) => (
        <Reveal as="article" lift className={`topic-card tone-${topic.tone}`} key={topic.name} delay={(index % 4) * 0.06}>
          <div className="photo-frame"><img src={topic.image} alt={t(topic.alt)} width="900" height="562" loading="lazy" /></div>
          <div className="topic-copy">
            <h3 className={topic.script && 'script'}>{t(topic.name)}</h3>
            {getLang() === 'en' && <span className={topic.script ? 'native script' : 'native'} lang="mr">{topic.native}</span>}
            {detailed && <p>{t(topic.description)}</p>}
            {detailed && <p className="practice"><b>{t('Children practise:')}</b> {t(topic.practice)}</p>}
          </div>
        </Reveal>
      ))}
      <TrialCard detailed={detailed} />
    </div>
  );
}
