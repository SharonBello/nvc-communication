// ═══════════════════════════════════════════════════════════════════
// ClosingHero — opens Section 8.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import styles from './ClosingHero.module.scss';

const STATS = [
  { value: '3', labelHe: 'דמואים מוכנים' },
  { value: '5', labelHe: 'כרטיסיות פרומפט' },
  { value: '1', labelHe: 'כרטיס אישי שלכם' },
];

const ClosingHero: React.FC = () => (
  <section className={styles.section}>
    <span className={styles.eyebrow}>סיכום</span>
    <h2 className={styles.title}>בשעתיים וחצי האחרונות בניתם משהו שיהיה בכיס שלכם.</h2>
    <p className={styles.lede}>
      תרגלתם NVC על שיחה שלכם. ראיתם איך אותה שיחה יוצאת אחרת בארבעת השלבים.
      <em> הכרטיס האישי שלכם</em> — להדפסה ולקיפול — הוא הדבר הראשון להוריד. הוא
      פוגש אתכם רגע לפני השיחה האמיתית.
    </p>

    <dl className={styles.stats}>
      {STATS.map(s => (
        <div key={s.labelHe} className={styles.stat}>
          <dt className={styles.statValue}>{s.value}</dt>
          <dd className={styles.statLabel}>{s.labelHe}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default ClosingHero;