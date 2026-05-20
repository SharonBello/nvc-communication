import React from 'react';
import styles from './ScriptIntro.module.scss';

const ScriptIntro: React.FC = () => (
  <section className={styles.section}>
    <span className={styles.eyebrow}>תרגיל חי · ⌗ 1</span>
    <h2 className={styles.title}>
      שיחה שאתם <em>יודעים שתבוא</em>. נכתוב אותה פעמיים.
    </h2>
    <p className={styles.lede}>
      בחרו שיחה אמיתית שאתם יודעים שתתרחש השבוע. תלמיד, הורה, מנהלת, רכזת — לא
      משנה מי. החשוב: <em>היא תקרה</em>. בפעם הראשונה נכתוב את מה ש"באמת היינו
      אומרים". בפעם השנייה — את ארבעת השלבים. ההפרש הוא ההוראה.
    </p>

    <ol className={styles.steps}>
      <li><span>שלב 1</span> שם השיחה — מי, על מה, מתי.</li>
      <li><span>שלב 2</span> מה שהייתם אומרים ברירת מחדל. 60 שניות. בלי לסנן.</li>
      <li><span>שלב 3</span> כתבו את אותה שיחה ב-4 שלבים. השוו.</li>
    </ol>
  </section>
);

export default ScriptIntro;