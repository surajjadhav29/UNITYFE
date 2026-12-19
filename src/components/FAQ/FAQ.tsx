import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS } from '../../data/business';
import styles from './FAQ.module.css';

const QUESTIONS = [
  {
    q: 'Where can I see the cars?',
    a: `At the Unity Motors showroom: ${BUSINESS.address}. Plus code ${BUSINESS.plusCode}.`,
  },
  {
    q: 'What are the showroom hours?',
    a: `${BUSINESS.hours}. ${BUSINESS.hoursNote}`,
  },
  {
    q: 'Can I take a test drive?',
    a: `Yes — call ${BUSINESS.phoneDisplay} or visit Kondhwa and the team will arrange a drive for cars that are available.`,
  },
  {
    q: 'How do prices work?',
    a: 'Asking price is shown on each listing. You finalise the deal at the showroom after you have seen the car and papers.',
  },
  {
    q: 'I want to sell my car — what next?',
    a: 'Use Sell Your Car to share basic details, then call or visit the showroom. The online form stays in your browser until a backend is connected.',
  },
] as const;

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <div className="container">
        <div className={styles.head}>
          <p className={styles.kicker}>FAQ</p>
          <h2 id="faq-heading">Questions buyers ask in Kondhwa</h2>
        </div>
        <div className={styles.wrap}>
          <div className={styles.aside}>
            <p className={styles.asideText}>
              Straight answers for buyers in Kondhwa, NIBM, Undri, and nearby — no callback forms,
              just call or visit the showroom.
            </p>
            <a className={styles.asideCta} href={`tel:${BUSINESS.phoneTel}`}>
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        <div className={styles.list}>
          {QUESTIONS.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className={expanded ? `${styles.item} ${styles.itemOpen}` : styles.item}>
                <button
                  type="button"
                  className={styles.question}
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  {item.q}
                  <ChevronDown
                    size={18}
                    className={expanded ? styles.chevronOpen : styles.chevron}
                    aria-hidden="true"
                  />
                </button>
                {expanded ? <p className={styles.answer}>{item.a}</p> : null}
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
