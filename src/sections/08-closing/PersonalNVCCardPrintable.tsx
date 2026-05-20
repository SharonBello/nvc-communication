// ═══════════════════════════════════════════════════════════════════
// PersonalNVCCardPrintable — prints the teacher's own NVC card,
// composed in §7, as a pocket-sized A6 layout (one A4 page, card
// centered with crop marks at the corners).
// Same print-portal pattern as M05/M06.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { TbDownload } from 'react-icons/tb';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import styles from './PersonalNVCCardPrintable.module.scss';

const K_CARD_SITU  = 'binai.m07.card.situation.v1';
const K_CARD_OBS   = 'binai.m07.card.observation.v1';
const K_CARD_FEEL  = 'binai.m07.card.feeling.v1';
const K_CARD_NEED  = 'binai.m07.card.need.v1';
const K_CARD_REQ   = 'binai.m07.card.request.v1';

function load(key: string): string {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}

const PersonalNVCCardPrintable: React.FC = () => {
  const { progress } = useProgressCtx();
  const [printing, setPrinting] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);

  const [card, setCard] = useState({
    situation:   load(K_CARD_SITU),
    observation: load(K_CARD_OBS),
    feeling:     load(K_CARD_FEEL),
    need:        load(K_CARD_NEED),
    request:     load(K_CARD_REQ),
  });

  useEffect(() => {
    let el = document.querySelector<HTMLElement>('.m07-print-host');
    if (!el) {
      el = document.createElement('div');
      el.className = 'm07-print-host';
      document.body.appendChild(el);
    }
    setHost(el);

    // Refresh card contents from localStorage on mount
    setCard({
      situation:   load(K_CARD_SITU),
      observation: load(K_CARD_OBS),
      feeling:     load(K_CARD_FEEL),
      need:        load(K_CARD_NEED),
      request:     load(K_CARD_REQ),
    });
  }, []);

  const hasContent = (
    card.observation.trim() || card.feeling.trim() ||
    card.need.trim()        || card.request.trim()
  );

  const handlePrint = () => {
    // re-read in case the teacher edited in §7 and came back
    setCard({
      situation:   load(K_CARD_SITU),
      observation: load(K_CARD_OBS),
      feeling:     load(K_CARD_FEEL),
      need:        load(K_CARD_NEED),
      request:     load(K_CARD_REQ),
    });
    setPrinting(true);
    requestAnimationFrame(() => {
      window.print();
      setTimeout(() => setPrinting(false), 200);
    });
  };

  const topic = progress.customTopic;
  const classLine = topic ? `${topic.subject} · כיתה ${topic.grade}` : '';

  return (
    <section className={styles.section}>
      <span className={styles.eyebrow}>הכרטיס שלכם · להדפסה</span>
      <h2 className={styles.title}>הכרטיס האישי שלכם — לקיפול ולכיס.</h2>

      <p className={styles.note}>
        זה הרגע שכתבתם אליו. <strong>השיחה האמיתית שלכם</strong>, ב-4 השלבים,
        בעיצוב של הקיט הסטנדרטי. הדפיסו, קפלו לחצי, ושימרו בקלסר או בכיס. תיקחו
        מבט רגע לפני השיחה.
      </p>

      <button
        type="button"
        className={styles.btn}
        onClick={handlePrint}
        disabled={!hasContent}
      >
        <TbDownload aria-hidden /> שמרו את הכרטיס שלי כ-PDF
      </button>

      {!hasContent && (
        <p className={styles.empty}>
          חסר תוכן. חזרו לחלק 7 ומלאו את הכרטיס.
        </p>
      )}

      {host && printing && hasContent && createPortal(
        <div className={styles.printPage}>
          <div className={styles.cropMarkTL} aria-hidden /><div className={styles.cropMarkTR} aria-hidden />
          <article className={styles.card}>
            <header className={styles.cardHeader}>
              <span className={styles.cardTag}>BinAI · NVC</span>
              {classLine && <span className={styles.cardClass}>{classLine}</span>}
            </header>

            <h1 className={styles.cardTitle}>{card.situation || (topic?.topic ?? 'השיחה שלי')}</h1>

            <ol className={styles.steps}>
              {[
                { n: '1', label: 'תצפית', val: card.observation },
                { n: '2', label: 'רגש',    val: card.feeling },
                { n: '3', label: 'צורך',   val: card.need },
                { n: '4', label: 'בקשה',   val: card.request },
              ].map(s => (
                <li key={s.n} className={styles.step}>
                  <span className={styles.stepNum}>{s.n}</span>
                  <div>
                    <span className={styles.stepLabel}>{s.label}</span>
                    <p className={styles.stepText}>{s.val}</p>
                  </div>
                </li>
              ))}
            </ol>

            <footer className={styles.cardFooter}>
              BinAI · M07 · תקשורת מקרבת · הכרטיס האישי שלי
            </footer>
          </article>
          <div className={styles.cropMarkBL} aria-hidden /><div className={styles.cropMarkBR} aria-hidden />
        </div>,
        host,
      )}
    </section>
  );
};

export default PersonalNVCCardPrintable;