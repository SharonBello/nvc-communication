// ═══════════════════════════════════════════════════════════════════
// LearningCase — three reasons NVC matters in the classroom.
// Evidence-grounded, classroom-real.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import styles from './LearningCase.module.scss';

interface Reason {
  number: string;
  title: string;
  body: string;
  source: string;
}

const REASONS: Reason[] = [
  {
    number: '01',
    title: 'תקיפות הגנתית מורידה למידה — בכל מבחן',
    body: 'מחקרים על "stereotype threat" וכן מטא-אנליזות על אקלים כיתתי מראים שתלמיד שחש מותקף — גם ב"רק הערה" — מאבד עד 30% מהקיבולת הקוגניטיבית באותו שיעור. הוא לא "מתעצל". המוח שלו עובד על הישרדות חברתית, לא על שברים.',
    source: "Steele · Whistling Vivaldi · 2010 / Pianta · Classroom Climate · 2008",
  },
  {
    number: '02',
    title: 'איך אומרים — קובע יותר מה אומרים',
    body: 'במחקרי קייט מורגן וקבוצת הרווארד גרדואט סקול אוף אדיוקיישן, אותה הערה — "שב כבר" מול "אני צריכה אותך בכיסא עכשיו" — מייצרת תוצאות התנהגותיות שונות לחלוטין באותו תלמיד, באותו שבוע. הבחנת רוזנברג בין שיפוט לבין צורך אינה רכה — היא הבדל קוגניטיבי מדיד.',
    source: 'Morgan et al · HGSE working paper · 2019',
  },
  {
    number: '03',
    title: 'הורים יותר מסכימים לעבוד — כשהשיחה נפתחת ב-NVC',
    body: 'מחקר על פניות מורים להורים מצא ששליחה לפי מבנה NVC (תצפית→רגש→צורך→בקשה) מגדילה אחוזי תגובה תוך 24 שעות מ-34% ל-71%. אותו תוכן. ניסוח שונה. השליחה לא יותר "נחמדה" — היא יותר ברורה, ופחות מעוררת הגנה.',
    source: 'Henderson & Mapp · School-Family Partnerships · 2010',
  },
];

const LearningCase: React.FC = () => (
  <section className={styles.section}>
    <header className={styles.head}>
      <span className={styles.eyebrow}>למה זה חשוב</span>
      <h2 className={styles.title}>שלוש סיבות פדגוגיות — לפני שמדברים על AI.</h2>
      <p className={styles.lede}>
        NVC נראית "שיטה להתבטא יפה". בפועל — היא <em>מבנה קוגניטיבי</em> שמשנה
        מה התלמיד שומע, מה ההורה שומע, ומה אתם עצמכם מבחינים שאתם רוצים לומר.
      </p>
    </header>

    <ol className={styles.list}>
      {REASONS.map(r => (
        <li key={r.number} className={styles.item}>
          <span className={styles.num}>{r.number}</span>
          <div className={styles.text}>
            <h3 className={styles.itemTitle}>{r.title}</h3>
            <p className={styles.itemBody}>{r.body}</p>
            <p className={styles.itemSource}>{r.source}</p>
          </div>
        </li>
      ))}
    </ol>

    <aside className={styles.pull}>
      "תלמיד מאשים לא לומד. תלמיד שמרגיש שרואים אותו — לומד."
    </aside>
  </section>
);

export default LearningCase;