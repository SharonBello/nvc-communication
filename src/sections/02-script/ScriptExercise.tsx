// ═══════════════════════════════════════════════════════════════════
// ScriptExercise — interactive 3-phase exercise.
// Phase 1: name the upcoming conversation
// Phase 2: write what you'd usually say
// Phase 3: rewrite in 4 NVC steps + comparison
// All state persists in localStorage.
// ═══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from 'react';
import { TbArrowLeft } from 'react-icons/tb';
import styles from './ScriptExercise.module.scss';

const KEY_NAME    = 'binai.m07.script.name.v1';
const KEY_DEFAULT = 'binai.m07.script.default.v1';
const KEY_OBS     = 'binai.m07.script.observation.v1';
const KEY_FEEL    = 'binai.m07.script.feeling.v1';
const KEY_NEED    = 'binai.m07.script.need.v1';
const KEY_REQ     = 'binai.m07.script.request.v1';

type Phase = 1 | 2 | 3;

function loadStr(key: string, fallback: string): string {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}
function saveStr(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* noop */ }
}

function wordCount(s: string): number {
  return s.trim() === '' ? 0 : s.trim().split(/\s+/).length;
}

const ScriptExercise: React.FC = () => {
  const [phase, setPhase] = useState<Phase>(1);
  const [name,        setName]        = useState<string>(() => loadStr(KEY_NAME, ''));
  const [defaultMsg,  setDefaultMsg]  = useState<string>(() => loadStr(KEY_DEFAULT, ''));
  const [observation, setObservation] = useState<string>(() => loadStr(KEY_OBS, ''));
  const [feeling,     setFeeling]     = useState<string>(() => loadStr(KEY_FEEL, ''));
  const [need,        setNeed]        = useState<string>(() => loadStr(KEY_NEED, ''));
  const [request,     setRequest]     = useState<string>(() => loadStr(KEY_REQ, ''));

  useEffect(() => { saveStr(KEY_NAME, name);             }, [name]);
  useEffect(() => { saveStr(KEY_DEFAULT, defaultMsg);    }, [defaultMsg]);
  useEffect(() => { saveStr(KEY_OBS, observation);       }, [observation]);
  useEffect(() => { saveStr(KEY_FEEL, feeling);          }, [feeling]);
  useEffect(() => { saveStr(KEY_NEED, need);             }, [need]);
  useEffect(() => { saveStr(KEY_REQ, request);           }, [request]);

  const defaultWords = useMemo(() => wordCount(defaultMsg), [defaultMsg]);
  const nvcWords     = useMemo(
    () => wordCount(observation) + wordCount(feeling) + wordCount(need) + wordCount(request),
    [observation, feeling, need, request],
  );

  const canAdvanceFrom1 = name.trim().length >= 10;
  const canAdvanceFrom2 = defaultMsg.trim().length >= 15;
  const canAdvanceFrom3 = observation.trim().length > 0
    && feeling.trim().length > 0
    && need.trim().length > 0
    && request.trim().length > 0;

  return (
    <section className={styles.section}>
      <div className={styles.phaseTabs}>
        {[1, 2, 3].map(n => (
          <button
            key={n}
            type="button"
            className={[styles.tab, phase === n && styles.tabActive].filter(Boolean).join(' ')}
            onClick={() => {
              if (n === 1) setPhase(1);
              if (n === 2 && canAdvanceFrom1) setPhase(2);
              if (n === 3 && canAdvanceFrom1 && canAdvanceFrom2) setPhase(3);
            }}
            disabled={
              (n === 2 && !canAdvanceFrom1) ||
              (n === 3 && !(canAdvanceFrom1 && canAdvanceFrom2))
            }
          >
            <span className={styles.tabNum}>0{n}</span>
            <span className={styles.tabLabel}>
              {n === 1 ? 'השיחה' : n === 2 ? 'ברירת מחדל' : '4 שלבים'}
            </span>
          </button>
        ))}
      </div>

      {/* PHASE 1 */}
      {phase === 1 && (
        <div className={styles.phase}>
          <h3 className={styles.phaseTitle}>שם השיחה — מי, על מה, מתי</h3>
          <p className={styles.phaseHint}>
            לא שיחה שאני מקווה שתתרחש — שיחה שאני <strong>יודעת שתתרחש השבוע</strong>.
            הורה שכנראה אצור איתו קשר, תלמיד שיש איתי מצב פתוח, רכזת שמחכה לתשובה.
          </p>
          <input
            type="text"
            className={styles.input}
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="למשל: השיחה עם אמא של נועה ביום שלישי — על הפלאפון בכיתה"
          />
          <div className={styles.phaseFooter}>
            <span className={styles.counter}>
              {wordCount(name)} <em>מילים</em>
            </span>
            <button
              type="button"
              className={styles.next}
              onClick={() => setPhase(2)}
              disabled={!canAdvanceFrom1}
            >
              <span>מה הייתי אומרת</span>
              <TbArrowLeft aria-hidden />
            </button>
          </div>
        </div>
      )}

      {/* PHASE 2 */}
      {phase === 2 && (
        <div className={styles.phase}>
          <h3 className={styles.phaseTitle}>מה שהייתי אומרת באמת · 60 שניות</h3>
          <p className={styles.phaseHint}>
            לא הניסוח המנוקה. <strong>הניסוח האמיתי</strong> — שעלה לכם פעם, או כמעט עלה.
            בלי לסנן. בלי תיקון פוליטיקלי. מה הייתם אומרים אם זה היה רק לבד מולה.
          </p>
          <textarea
            className={styles.textarea}
            value={defaultMsg}
            onChange={e => setDefaultMsg(e.target.value)}
            placeholder="למה לא ענית לי על שתי ההודעות שלי? הילדה שלך..."
            rows={5}
          />
          <div className={styles.phaseFooter}>
            <button type="button" className={styles.back} onClick={() => setPhase(1)}>← חזרה</button>
            <span className={styles.counter}>
              {defaultWords} <em>מילים</em>
            </span>
            <button
              type="button"
              className={styles.next}
              onClick={() => setPhase(3)}
              disabled={!canAdvanceFrom2}
            >
              <span>עכשיו — ב-4 שלבים</span>
              <TbArrowLeft aria-hidden />
            </button>
          </div>
        </div>
      )}

      {/* PHASE 3 */}
      {phase === 3 && (
        <div className={styles.phase}>
          <h3 className={styles.phaseTitle}>אותה שיחה · ב-4 שלבים</h3>
          <p className={styles.phaseHint}>
            כתבו כל שלב בנפרד. אם עוד לא מובן מה זה צורך לעומת רגש — לא נורא,
            תרגישו את ההבדל בעצמכם. המסך הבא (סעיף 3) מסביר במדויק.
          </p>

          <div className={styles.fourFields}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className={styles.fieldNum}>1</span>
                <span>תצפית</span>
                <em>· מה ראיתי, בלי שיפוט</em>
              </label>
              <textarea
                className={styles.textarea}
                value={observation}
                onChange={e => setObservation(e.target.value)}
                placeholder="בשבועיים האחרונים שלחתי לך שתי הודעות ולא קיבלתי מענה..."
                rows={2}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className={styles.fieldNum}>2</span>
                <span>רגש</span>
                <em>· מה אני מרגישה, לא חושבת</em>
              </label>
              <textarea
                className={styles.textarea}
                value={feeling}
                onChange={e => setFeeling(e.target.value)}
                placeholder="אני מרגישה מתוסכלת ומודאגת..."
                rows={2}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className={styles.fieldNum}>3</span>
                <span>צורך</span>
                <em>· הצורך שלי, לא מה אני רוצה ממנה</em>
              </label>
              <textarea
                className={styles.textarea}
                value={need}
                onChange={e => setNeed(e.target.value)}
                placeholder="אני צריכה לדעת שיש לי איתך קשר עובד..."
                rows={2}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className={styles.fieldNum}>4</span>
                <span>בקשה</span>
                <em>· קונקרטית, אפשרית, אפשר לה לסרב</em>
              </label>
              <textarea
                className={styles.textarea}
                value={request}
                onChange={e => setRequest(e.target.value)}
                placeholder="האם תוכלי לסמן לי 2 חלונות זמן השבוע שעובדים לך?"
                rows={2}
              />
            </div>
          </div>

          {/* SIDE-BY-SIDE COMPARISON */}
          {canAdvanceFrom3 && (
            <div className={styles.compare}>
              <div className={styles.compareCol}>
                <span className={styles.compareLabel}>ברירת מחדל</span>
                <span className={styles.compareNum}>{defaultWords}</span>
                <span className={styles.compareUnit}>מילים</span>
              </div>
              <div className={styles.compareMid} aria-hidden>×</div>
              <div className={styles.compareCol}>
                <span className={styles.compareLabel}>NVC</span>
                <span className={[styles.compareNum, styles.compareNumAccent].join(' ')}>{nvcWords}</span>
                <span className={styles.compareUnit}>מילים</span>
              </div>
            </div>
          )}

          <div className={styles.phaseFooter}>
            <button type="button" className={styles.back} onClick={() => setPhase(2)}>← חזרה</button>
            {canAdvanceFrom3 && (
              <span className={styles.done}>נשמר. הניסוחים יחכו לכם בחלק 7.</span>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default ScriptExercise;