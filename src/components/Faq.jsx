import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { business } from '../config/site.js';
import { faqs } from '../data/faqs.js';
import { t } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';
import { WhatsAppButton } from './ui.jsx';

export default function Faq() {
  const id = useId();
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(0);
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.28, ease: 'easeInOut' };

  return (
    <div className="faq-layout">
      <div className="faq-intro">
        <div className="eyebrow">{t('FOR PARENTS')}</div>
        <h2>{t('Questions parents ask')}</h2>
        <div className="faq-help">
          <b>{t('Still have a question?')}</b>
          <p>{t(`Call or message us, ${business.days}, ${business.hours}.`)}</p>
          <a className="btn btn--primary" href={`tel:${business.tel}`}>{business.phone}</a>
          <WhatsAppButton href={whatsappLink()}>Ask on WhatsApp</WhatsAppButton>
        </div>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => {
          const isOpen = open === index;
          return (
            <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={question}>
              <h3>
                <button
                  type="button"
                  id={`${id}-q${index}`}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? `${id}-a${index}` : undefined}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  {t(question)}<span className="faq-sign" aria-hidden="true" />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq-answer"
                    id={`${id}-a${index}`}
                    role="region"
                    aria-labelledby={`${id}-q${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={transition}
                  >
                    <p>{t(answer)}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
