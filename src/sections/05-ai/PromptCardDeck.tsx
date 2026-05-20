// ═══════════════════════════════════════════════════════════════════
// PromptCardDeck — overview of 5 NVC prompt cards + the "Translate"
// card (the most-used one) shown in full.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import { PROMPT_CARDS, PROMPT_CARD_BY_ID } from '@/data/promptCards';
import PromptCard from '@/components/PromptCard/PromptCard';
import styles from './PromptCardDeck.module.scss';

const PromptCardDeck: React.FC = () => {
  const translate = PROMPT_CARD_BY_ID['translate'];

  return (
    <section className={styles.section}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>הקיט · חמש כרטיסיות</span>
        <h2 className={styles.title}>חמש כרטיסיות פרומפט לרגעי שיחה.</h2>
        <p className={styles.lede}>
          לכל אחת — סוג רגע. שלוש מהן תקבלו הדגמה מלאה בחלק הבא, בלשוניות. את
          הראשונה — נצלול אליה עכשיו, כי היא הכלי הכי שימושי בלחץ.
        </p>
      </header>

      <ul className={styles.deck}>
        {PROMPT_CARDS.map(c => (
          <li key={c.id} className={styles.deckItem}>
            <span className={styles.deckNum}>{c.number}</span>
            <div className={styles.deckBody}>
              <h3 className={styles.deckName}>{c.nameHe}</h3>
              <p className={styles.deckTag}>{c.taglineHe}</p>
              <p className={styles.deckWhen}>{c.whenToUseHe}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.full}>
        <span className={styles.fullEyebrow}>כרטיסייה 01 · במלואה</span>
        <PromptCard
          prompt={{
            roleHe: translate.roleHe,
            contextHe: translate.contextHe,
            taskHe: translate.taskHe,
            constraintsHe: translate.constraintsHe,
          }}
          nameHe={translate.nameHe}
          exampleHe={translate.exampleHe}
        />
      </div>

      <p className={styles.bridge}>
        בחלק הבא — שלוש הסיטואציות הקלאסיות בכיתה. בלשוניות.
      </p>
    </section>
  );
};

export default PromptCardDeck;