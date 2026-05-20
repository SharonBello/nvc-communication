// ═══════════════════════════════════════════════════════════════════
// PersonalCardPreview — reads the same localStorage keys as the
// composer and renders a LIVE preview of the personal NVC card in the
// exact design used by Section 8's printable.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import type { CustomTopic } from '@/types/module.types';
import styles from './PersonalCardPreview.module.scss';

interface Props {
  topic: CustomTopic;
}

const K_CARD_SITU  = 'binai.m07.card.situation.v1';
const K_CARD_OBS   = 'binai.m07.card.observation.v1';
const K_CARD_FEEL  = 'binai.m07.card.feeling.v1';
const K_CARD_NEED  = 'binai.m07.card.need.v1';
const K_CARD_REQ   = 'binai.m07.card.request.v1';

function load(key: string): string {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}

const PersonalCardPreview: React.FC<Props> = ({ topic }) => {
  const [draft, setDraft] = useState({
    situation:   load(K_CARD_SITU),
    observation: load(K_CARD_OBS),
    feeling:     load(K_CARD_FEEL),
    need:        load(K_CARD_NEED),
    request:     load(K_CARD_REQ),
  });

  // Poll localStorage every 300ms while preview is mounted (composer
  // saves on each keystroke; we keep this simple without lifting state).
  useEffect(() => {
    const id = setInterval(() => {
      setDraft({
        situation:   load(K_CARD_SITU),
        observation: load(K_CARD_OBS),
        feeling:     load(K_CARD_FEEL),
        need:        load(K_CARD_NEED),
        request:     load(K_CARD_REQ),
      });
    }, 300);
    return () => clearInterval(id);
  }, []);

  const ph = '...';
  const filled = (
    draft.observation.trim().length > 0 ||
    draft.feeling.trim().length > 0 ||
    draft.need.trim().length > 0 ||
    draft.request.trim().length > 0
  );

  return (
    <aside className={styles.wrap}>
      <span className={styles.eyebrow}>תצוגה מקדימה · הכרטיס שלכם</span>

      <article className={styles.card}>
        <header className={styles.cardHeader}>
          <span className={styles.cardTag}>BinAI · NVC</span>
          <span className={styles.cardClass}>{topic.subject} · כיתה {topic.grade}</span>
        </header>

        <h2 className={styles.cardTitle}>{draft.situation || topic.topic || 'השיחה שלי'}</h2>

        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.stepNum}>1</span>
            <div className={styles.stepBody}>
              <span className={styles.stepLabel}>תצפית</span>
              <p className={!draft.observation ? styles.stepEmpty : ''}>
                {draft.observation || ph}
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span className={styles.stepNum}>2</span>
            <div className={styles.stepBody}>
              <span className={styles.stepLabel}>רגש</span>
              <p className={!draft.feeling ? styles.stepEmpty : ''}>
                {draft.feeling || ph}
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span className={styles.stepNum}>3</span>
            <div className={styles.stepBody}>
              <span className={styles.stepLabel}>צורך</span>
              <p className={!draft.need ? styles.stepEmpty : ''}>
                {draft.need || ph}
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span className={styles.stepNum}>4</span>
            <div className={styles.stepBody}>
              <span className={styles.stepLabel}>בקשה</span>
              <p className={!draft.request ? styles.stepEmpty : ''}>
                {draft.request || ph}
              </p>
            </div>
          </li>
        </ol>

        <footer className={styles.cardFooter}>
          BinAI · M07 · תקשורת מקרבת
        </footer>
      </article>

      {!filled && (
        <p className={styles.hint}>
          מלאו את השלבים בצד — תראו את הכרטיס מתעדכן בזמן אמת.
        </p>
      )}
    </aside>
  );
};

export default PersonalCardPreview;