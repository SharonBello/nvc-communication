// ═══════════════════════════════════════════════════════════════════
// Section 08 — סיכום (15 min)
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import ClosingHero from './ClosingHero';
import LessonPDFSet from './LessonPDFSet';
import PromptCardsPrintable from './PromptCardsPrintable';
import PersonalNVCCardPrintable from './PersonalNVCCardPrintable';
import styles from './index.module.scss';

const KEY_COMMIT = 'binai.m07.commit.v1';

function loadCommit(): string {
  try { return localStorage.getItem(KEY_COMMIT) ?? ''; } catch { return ''; }
}
function saveCommit(value: string): void {
  try { localStorage.setItem(KEY_COMMIT, value); } catch { /* noop */ }
}

const ClosingSection: React.FC = () => {
  const { complete } = useProgressCtx();
  const [commit, setCommit] = useState<string>(() => loadCommit());
  const [done, setDone] = useState(false);

  useEffect(() => { saveCommit(commit); }, [commit]);

  const handleComplete = () => {
    complete('closing');
    setDone(true);
  };

  return (
    <SectionShell id="closing">
      <ClosingHero />
      <PersonalNVCCardPrintable />
      <LessonPDFSet />
      <PromptCardsPrintable />

      <section className={styles.commit}>
        <span className={styles.eyebrow}>שיחה אחת · השבוע</span>
        <h2 className={styles.title}>
          איזו שיחה אתם <em>הולכים באמת לקיים</em> השבוע?
        </h2>
        <p className={styles.lede}>
          לא עוד יחידה שלמה. שיחה אחת. עם הכרטיס בכיס. כתבו מתי וקראו לזה
          התחייבות — סיכוי גבוה יותר שזה יקרה.
        </p>
        <textarea
          className={styles.textarea}
          value={commit}
          onChange={e => setCommit(e.target.value)}
          placeholder="ביום שלישי, בסוף יום העבודה, אקיים את השיחה עם..."
          rows={4}
        />

        <button
          type="button"
          className={styles.completeBtn}
          onClick={handleComplete}
          disabled={done || commit.trim().length < 10}
        >
          {done ? 'סומן כהושלם ✓' : 'סיימתי את ההשתלמות'}
        </button>

        {done && (
          <p className={styles.thanks}>
            תודה שלמדתם איתנו. הכרטיס שלכם, השיעורים והכרטיסיות — שמורים אצלכם.
            חזרו לכאן בכל זמן.
          </p>
        )}
      </section>
    </SectionShell>
  );
};

export default ClosingSection;