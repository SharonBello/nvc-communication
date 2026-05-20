// ═══════════════════════════════════════════════════════════════════
// PersonalReframe — names how teachers ALREADY use NVC's structure
// in their best moments. Builds confidence before the rigor.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import styles from './PersonalReframe.module.scss';

const MOMENTS: string[] = [
  'מתי הוצאתם מילד "מה היה לך חשוב שם?" — במקום "למה עשית את זה?"',
  'מתי אמרתם להורה "אני מודאגת" — במקום "הילד שלך לא בסדר"?',
  'מתי החזקתם בקול שקט מול תלמיד שהקפיץ לכם — בלי לאבד שליטה?',
  'מתי שאלתם תלמיד "מה תרצה שיקרה?" במקום "מה אתה רוצה?"',
];

const PersonalReframe: React.FC = () => (
  <section className={styles.section}>
    <header className={styles.head}>
      <span className={styles.eyebrow}>אתם כבר עושים את זה</span>
      <h2 className={styles.title}>
        NVC היא לא <em>שיטה חדשה</em>. היא שם לרגעים שלכם הכי טובים.
      </h2>
      <p className={styles.lede}>
        ברגעים הכי טובים שלכם — אתם כבר מבחינים בין תצפית לבין שיפוט, בין רגש
        לבין מחשבה, בין דרישה לבין בקשה. ההשתלמות הזאת תיתן לזה <em>שם, מבנה,
        ושיטה</em> — כדי שזה לא יקרה רק במקרה.
      </p>
    </header>

    <ul className={styles.moments}>
      {MOMENTS.map((m, i) => (
        <li key={i} className={styles.moment}>
          <span className={styles.dot} aria-hidden />
          <span>{m}</span>
        </li>
      ))}
    </ul>

    <div className={styles.bridge}>
      <hr className={styles.rule} aria-hidden />
      <p className={styles.bridgeText}>
        כל אלה — NVC. הסטרוקטורה של רוזנברג היא לא כפייה — היא <strong>תזכורת</strong>
        ברגעים שאתם פוגעים בקרבות בלי להתכוון. בשלוש השעות הבאות נבנה אותה לכם
        ככלי שמיועד לתפעול קל, במציאות עמוסה.
      </p>
      <p className={styles.bridgeNext}>
        בחלק הבא — תרגיל קצר. תכינו שיחה אמיתית שאתם יודעים שבאה השבוע.
      </p>
    </div>
  </section>
);

export default PersonalReframe;