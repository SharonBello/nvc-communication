// ═══════════════════════════════════════════════════════════════════
// ScriptReflection — names the shift the exercise produced.
// The same conversation, two endings.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import styles from './ScriptReflection.module.scss';

const ScriptReflection: React.FC = () => (
  <section className={styles.section}>
    <span className={styles.eyebrow}>מה הרגע השתנה</span>
    <h2 className={styles.title}>
      אותה שיחה. <em>שתי תוצאות צפויות</em>.
    </h2>

    <div className={styles.split}>
      <div className={styles.bubble}>
        <span className={styles.bubbleLabel}>אם תשלחו את הראשונה</span>
        <p>
          הצד השני יקרא את המשפט הראשון, יזהה האשמה, יסגור בהגנה. גם אם יענה
          לכם — יענה ל"מה שתקפת אותו עליו", לא לבקשה שלכם.
        </p>
      </div>

      <div className={[styles.bubble, styles.bubbleAccent].join(' ')}>
        <span className={styles.bubbleLabel}>אם תשלחו את השנייה</span>
        <p>
          הצד השני יקרא תצפית עובדתית — לא מותקפת. ילך לרגש שלכם — לא יגן על
          עצמו. ישמע את הצורך. יוכל להגיב לבקשה. <em>סיכוי גבוה לשיחה</em>.
        </p>
      </div>
    </div>

    <aside className={styles.takeaway}>
      <p>
        <strong>הנקודה:</strong> NVC היא לא "להתבטא יפה". היא <em>לא להפעיל את
        מנגנון ההגנה של הצד השני</em>. כי כל עוד הוא בהגנה — שום שיחה לא תתקיים.
      </p>
      <p className={styles.next}>
        בחלק הבא — ניכנס לעומק לארבעת השלבים. תצפית לעומת שיפוט, רגש לעומת
        מחשבה, צורך לעומת אסטרטגיה, בקשה לעומת דרישה.
      </p>
    </aside>
  </section>
);

export default ScriptReflection;