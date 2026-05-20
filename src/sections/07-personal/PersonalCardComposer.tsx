// ═══════════════════════════════════════════════════════════════════
// PersonalCardComposer — inputs for the 4 NVC steps + situation name.
// Seeds initial values from the §2 ScriptExercise localStorage keys,
// then saves to a separate set of keys (binai.m07.card.*) so the
// teacher can refine without losing the original draft.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from 'react';
import type { CustomTopic } from '@/types/module.types';
import styles from './PersonalCardComposer.module.scss';

interface Props {
  topic: CustomTopic;
}

const K_CARD_SITU  = 'binai.m07.card.situation.v1';
const K_CARD_OBS   = 'binai.m07.card.observation.v1';
const K_CARD_FEEL  = 'binai.m07.card.feeling.v1';
const K_CARD_NEED  = 'binai.m07.card.need.v1';
const K_CARD_REQ   = 'binai.m07.card.request.v1';

// Seed keys from §2 if card keys empty
const K_SCRIPT_NAME = 'binai.m07.script.name.v1';
const K_SCRIPT_OBS  = 'binai.m07.script.observation.v1';
const K_SCRIPT_FEEL = 'binai.m07.script.feeling.v1';
const K_SCRIPT_NEED = 'binai.m07.script.need.v1';
const K_SCRIPT_REQ  = 'binai.m07.script.request.v1';

function load(key: string): string {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}
function save(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* noop */ }
}

const PersonalCardComposer: React.FC<Props> = ({ topic }) => {
  const [situation,   setSituation]   = useState<string>(() => load(K_CARD_SITU) || load(K_SCRIPT_NAME) || topic.topic);
  const [observation, setObservation] = useState<string>(() => load(K_CARD_OBS)  || load(K_SCRIPT_OBS));
  const [feeling,     setFeeling]     = useState<string>(() => load(K_CARD_FEEL) || load(K_SCRIPT_FEEL));
  const [need,        setNeed]        = useState<string>(() => load(K_CARD_NEED) || load(K_SCRIPT_NEED));
  const [request,     setRequest]     = useState<string>(() => load(K_CARD_REQ)  || load(K_SCRIPT_REQ));

  useEffect(() => { save(K_CARD_SITU, situation);   }, [situation]);
  useEffect(() => { save(K_CARD_OBS, observation);  }, [observation]);
  useEffect(() => { save(K_CARD_FEEL, feeling);     }, [feeling]);
  useEffect(() => { save(K_CARD_NEED, need);        }, [need]);
  useEffect(() => { save(K_CARD_REQ, request);      }, [request]);

  return (
    <section className={styles.section}>
      <span className={styles.eyebrow}>נסחו · 4 שלבים</span>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>שם השיחה</span>
        <input
          type="text"
          className={styles.input}
          value={situation}
          onChange={e => setSituation(e.target.value)}
          placeholder="שיחה עם אמא של נועה · יום שלישי"
        />
      </label>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>
          <span className={styles.fieldNum}>1</span>
          תצפית <em>· עובדתי, בלי שיפוט</em>
        </span>
        <textarea
          className={styles.textarea}
          rows={2}
          value={observation}
          onChange={e => setObservation(e.target.value)}
          placeholder='בשבועיים האחרונים שלחתי לך 2 הודעות ולא קיבלתי מענה...'
        />
      </label>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>
          <span className={styles.fieldNum}>2</span>
          רגש <em>· מה אני מרגישה</em>
        </span>
        <textarea
          className={styles.textarea}
          rows={2}
          value={feeling}
          onChange={e => setFeeling(e.target.value)}
          placeholder='אני מרגישה מתוסכלת ומודאגת...'
        />
      </label>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>
          <span className={styles.fieldNum}>3</span>
          צורך <em>· הצורך שלי, פתוח</em>
        </span>
        <textarea
          className={styles.textarea}
          rows={2}
          value={need}
          onChange={e => setNeed(e.target.value)}
          placeholder='אני צריכה לדעת שיש לי איתך קשר עובד...'
        />
      </label>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>
          <span className={styles.fieldNum}>4</span>
          בקשה <em>· קונקרטית, אפשר לסרב</em>
        </span>
        <textarea
          className={styles.textarea}
          rows={2}
          value={request}
          onChange={e => setRequest(e.target.value)}
          placeholder='האם תוכלי לסמן לי 2 חלונות זמן השבוע?'
        />
      </label>

      <p className={styles.tip}>
        כל שינוי נשמר אוטומטית. הצד הימני מציג איך הכרטיס ייראה בהדפסה.
      </p>
    </section>
  );
};

export default PersonalCardComposer;