// ═══════════════════════════════════════════════════════════════════
// Section 07 — הכרטיס האישי שלכם (30 min)
//
// The teacher composes their own NVC for their real upcoming
// conversation, with a LIVE PREVIEW of how it will look as a
// printable card (in the same design as the standard kit).
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import { useProgressCtx } from '@/components/ModuleShell/ModuleProgressContext';
import PersonalCardComposer from './PersonalCardComposer';
import PersonalCardPreview from './PersonalCardPreview';
import styles from './index.module.scss';

const PersonalSection: React.FC = () => {
  const { progress } = useProgressCtx();
  const topic = progress.customTopic;

  return (
    <SectionShell id="personal">
      <header className={styles.head}>
        <span className={styles.eyebrow}>החלק שלכם · 30 דקות</span>
        <h2 className={styles.title}>הכרטיס האישי שלכם — לשיחה שבחרתם.</h2>
        <p className={styles.lede}>
          הניסוחים מהתרגיל בחלק 2 חיכו לכם. עכשיו נשייף אותם — נסחו את ארבעת
          השלבים מחדש לאור מה שלמדתם. הצד הימני <em>מציג את הכרטיס</em> כפי
          שהוא ייראה כשתדפיסו אותו.
        </p>
      </header>

      {!topic && (
        <p className={styles.warn}>
          חסרים פרטי השיחה. חזרו לחלק 4 (הפסקה) ומלאו את הטופס.
        </p>
      )}

      {topic && (
        <div className={styles.split}>
          <PersonalCardComposer topic={topic} />
          <PersonalCardPreview topic={topic} />
        </div>
      )}
    </SectionShell>
  );
};

export default PersonalSection;