// ═══════════════════════════════════════════════════════════════════
// AIReframe — "AI is a draft editor, not your voice"
// What AI WON'T do vs WILL do, NVC-specific.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import styles from './AIReframe.module.scss';

const CANNOT = [
  'את ההיסטוריה שלכם עם ההורה הזה (היא יודעת)',
  'את הטון של העו"ש בכיתה הזאת ביום ראשון',
  'מתי "אני מודאגת" יקרא ככנות ומתי כמניפולציה',
  'מי הילד הזה כשהוא בבית, מה הוא חווה בבוקר',
  'אם השיחה הזאת בכלל צריכה לקרות',
];

const CAN = [
  'לתרגם משפט "תקיף" אחד לארבעת השלבים — בדקה',
  'לכתוב 3 וריאציות של אותה הודעה — קצרה, בינונית, מלאה',
  'להזכיר לכם מה רגש לעומת מחשבה ("אני מרגישה שמזלזלים בי" אינה רגש)',
  'להציע מילים פתוחות לבקשה — שאפשר לסרב להן',
  'לעזור לתקן אחרי שזה התפוצץ — מה לומר עכשיו, בלי תירוצים',
];

const AIReframe: React.FC = () => (
  <section className={styles.section}>
    <header className={styles.head}>
      <span className={styles.eyebrow}>עכשיו AI נכנס</span>
      <h2 className={styles.title}>
        הוא לא <em>ידבר בשבילכם</em>. הוא יעזור לעצב את הניסוח <em>לפני</em> ששולחים.
      </h2>
      <p className={styles.lede}>
        כל הניסוח בשיחה הקריטית — שלכם. כל ההיסטוריה, הטון, ההקשר — שלכם. AI
        נכנס בנקודה אחת בלבד: <em>הניסוח של המשפט הראשון</em>, רגע לפני
        ששולחים. שם הוא יכול לחסוך לכם פצעים.
      </p>
    </header>

    <div className={styles.split}>
      <div className={styles.col}>
        <span className={styles.colTag}>AI לא ידע</span>
        <ul className={styles.list}>
          {CANNOT.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
        <p className={styles.colCoda}>
          לכן <strong>השליחה היא שלכם</strong>. AI מציע — אתם בוחרים. הוא לא
          מכיר את הצד השני. אתם — כן.
        </p>
      </div>

      <div className={styles.divider} aria-hidden />

      <div className={styles.col}>
        <span className={[styles.colTag, styles.colTagAccent].join(' ')}>AI יעזור עם</span>
        <ul className={styles.list}>
          {CAN.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
        <p className={styles.colCoda}>
          <strong>הצוואר הצר ב-NVC</strong> אינו ההבנה — אלא הניסוח <em>במצב לחץ</em>.
          בדיוק שם AI יעזור — לא ברגע השיחה, אלא בכתיבה לפניה.
        </p>
      </div>
    </div>
  </section>
);

export default AIReframe;