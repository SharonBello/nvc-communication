import React from 'react';
import styles from './SituationsIntro.module.scss';

const SituationsIntro: React.FC = () => (
  <section className={styles.section}>
    <span className={styles.eyebrow}>שלוש סיטואציות · בלשוניות</span>
    <h2 className={styles.title}>איך זה עובד בשלוש הסיטואציות הקלאסיות.</h2>
    <p className={styles.lede}>
      כל סיטואציה — אתגר אמיתי, פרומפט מלא, פלט AI, ושיעור או תסריט שיצאו ממנו.
      לחצו על לשונית כדי לעבור — אפשר לחזור בין השלוש בכל זמן.
    </p>
  </section>
);

export default SituationsIntro;