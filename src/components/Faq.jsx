import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { t, useLang } from '../i18n/index.js';
import { whatsappLink } from '../whatsapp.js';

const questions = [
  ['Which classes and courses are available?', 'MJ Classes lists school SSC and CBSE support, and 11th and 12th Science and Commerce. Contact the institute to confirm current batches.'],
  ['What are the timings?', 'The institute is open Monday to Saturday, 8:30 AM–8:00 PM. Your child’s own batch time depends on the class and course, so please confirm it with us.'],
  ['How do I choose the right batch?', 'Tell us the student’s class, board and course. We’ll share the current batches and help you choose one that suits your child.'],
  ['What are the fees and batch timings?', 'They can vary by course and current batch. WhatsApp or call MJ Classes for the latest details before applying.'],
  ['Can my child attend a demo class?', 'Use the enquiry form to request a free demo. The institute can confirm a suitable time and availability.'],
  ['What are Sanskar Classes?', 'They introduce children to good habits, values and tradition through daily prayers, basic rituals and etiquette, Shubham Karoti, Hanuman Chalisa and Ramraksha Stotra. Ask us for the age group, days and fees.'],
  ['Where is MJ Classes?', 'Office No. 11, Siddeshwari Corner, Diva Antilia, Wing-B, Kharadi, Maharashtra 410220. Open the map on the Contact page for directions.'],
];

export default function Faq() {
  useLang();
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
          <p>{t('Call or message us, Monday to Saturday, 8:30 AM–8:00 PM.')}</p>
          <a className="btn gold" href="tel:+917387859144">+91 73878 59144</a>
          <a
            className="btn faq-whatsapp"
            href={whatsappLink(t('Hello MJ Classes, I would like to know more about your courses and admission process.'))}
            target="_blank"
            rel="noreferrer"
          >
            {t('Ask on WhatsApp')}
          </a>
        </div>
      </div>
      <div className="faq-list">
        {questions.map(([question, answer], index) => {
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
