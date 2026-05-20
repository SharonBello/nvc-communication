// ═══════════════════════════════════════════════════════════════════
// FourStepsDeep — the 4 steps + the ONE confusion teachers fall
// into at each. Side-by-side "this/not this" pairs.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import styles from './FourStepsDeep.module.scss';

interface Step {
  number: string;
  nameHe: string;
  englishHe: string;
  conceptHe: string;
  yesHe: string;     // example of NVC
  noHe: string;      // common mistake
  whyHe: string;     // what goes wrong with the mistake
}

const STEPS: Step[] = [
  {
    number: '01',
    nameHe: 'תצפית',
    englishHe: 'Observation',
    conceptHe: 'תיאור עובדתי של מה שראית — בלי הערכה, בלי תווית, בלי "תמיד" או "אף פעם".',
    yesHe: '"השבוע איחרת ב-3 שיעורים."',
    noHe: '"אתה תמיד מאחר. אתה לא רציני."',
    whyHe: '"תמיד" מזמין הגנה. עובדה ספציפית מזמינה תגובה.',
  },
  {
    number: '02',
    nameHe: 'רגש',
    englishHe: 'Feeling',
    conceptHe: 'מה אתם באמת מרגישים — רגש בלבד. לא מחשבה שמתחפשת לרגש.',
    yesHe: '"אני מתוסכלת. אני מודאגת."',
    noHe: '"אני מרגישה שאתה לא מקשיב. אני מרגישה שמזלזלים בי."',
    whyHe: '"אני מרגישה ש..." זה לא רגש — זה האשמה במסווה. רגש הוא מילה אחת.',
  },
  {
    number: '03',
    nameHe: 'צורך',
    englishHe: 'Need',
    conceptHe: 'הצורך הלא-ממומש שלכם — בעצמכם. לא מה שאתם רוצים מהאחר. לא אסטרטגיה — צורך.',
    yesHe: '"אני צריכה לדעת שיש לי קשר עובד איתך."',
    noHe: '"אני צריכה שתעני להודעות שלי תוך שעה."',
    whyHe: 'הראשון הוא צורך (קשר). השני הוא אסטרטגיה אחת מתוך 10 אפשרויות שיענו על הצורך. צורך — פתוח. אסטרטגיה — סגורה.',
  },
  {
    number: '04',
    nameHe: 'בקשה',
    englishHe: 'Request',
    conceptHe: 'מה אתם מבקשים — קונקרטית, אפשרית, וניתן לסרב לה. אם אי אפשר לסרב — זאת דרישה, לא בקשה.',
    yesHe: '"האם תוכלי לסמן לי 2 חלונות זמן השבוע?"',
    noHe: '"אני מצפה שתהיי זמינה לי השבוע."',
    whyHe: 'הראשון משאיר לה אופציה — והיא משיב בכן או לא. השני מציב מציאות שאין לה דרך החוצה ממנה — חוץ מהגנה.',
  },
];

const FourStepsDeep: React.FC = () => (
  <section className={styles.section}>
    <header className={styles.head}>
      <span className={styles.eyebrow}>בעומק</span>
      <h2 className={styles.title}>ארבעת השלבים — וההבחנות שכולם מפספסים.</h2>
      <p className={styles.lede}>
        אנשים שאומרים "ניסיתי NVC, לא עבד" כמעט תמיד נופלים על אחד מארבעת
        השלבים הללו. בכל אחד יש <em>מלכודת אחת ברורה</em>. אם תזהו אותה — תוכלו
        לתקן בזמן.
      </p>
    </header>

    <ol className={styles.list}>
      {STEPS.map(s => (
        <li key={s.number} className={styles.item}>
          <div className={styles.itemHead}>
            <span className={styles.num}>{s.number}</span>
            <div>
              <h3 className={styles.itemName}>{s.nameHe}</h3>
              <span className={styles.itemEn}>{s.englishHe}</span>
            </div>
          </div>

          <p className={styles.concept}>{s.conceptHe}</p>

          <div className={styles.examples}>
            <div className={[styles.exBox, styles.exYes].join(' ')}>
              <span className={styles.exLabel}>NVC</span>
              <p>{s.yesHe}</p>
            </div>
            <div className={[styles.exBox, styles.exNo].join(' ')}>
              <span className={styles.exLabel}>הטעות הנפוצה</span>
              <p>{s.noHe}</p>
            </div>
          </div>

          <p className={styles.why}>
            <span>למה זה משנה ·</span> {s.whyHe}
          </p>
        </li>
      ))}
    </ol>
  </section>
);

export default FourStepsDeep;