// ═══════════════════════════════════════════════════════════════════
// M07 · Section flow
//
// Teacher experiences NVC first (translates own difficult moment),
// then learns the 4 steps in depth, then meets AI as a drafting partner
// for difficult conversations.
// ═══════════════════════════════════════════════════════════════════
import type { SectionId, SectionMeta } from '@/types/module.types';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'opening',
    number: 1,
    path: '/opening',
    shortHe: 'פתיחה',
    titleHe: 'תקשורת מקרבת בכיתה',
    subtitleHe: 'למה זה משנה לתלמידים — ולמה אתם כבר משתמשים בחלקים מזה',
    minutes: 25,
  },
  {
    id: 'script',
    number: 2,
    path: '/script',
    shortHe: 'תרגום',
    titleHe: 'תרגום הרגע הקשה שלכם',
    subtitleHe: 'רגע אמיתי שלכם — דרך ארבעת השלבים. ההבדל בולט.',
    minutes: 20,
  },
  {
    id: 'fourSteps',
    number: 3,
    path: '/fourSteps',
    shortHe: 'ארבעת השלבים',
    titleHe: 'ארבעת השלבים של רוזנברג',
    subtitleHe: 'תצפית · רגש · צורך · בקשה. שני ההבדלים שמכריעים בכל אחד.',
    minutes: 15,
  },
  {
    id: 'break',
    number: 4,
    path: '/break',
    shortHe: 'הפסקה',
    titleHe: 'הפסקה · בחירת השיחה שלכם',
    subtitleHe: 'אוויר ומים, ואז — איזו שיחה אמיתית תכינו בחלק האחרון',
    minutes: 15,
  },
  {
    id: 'ai',
    number: 5,
    path: '/ai',
    shortHe: 'AI נכנס',
    titleHe: 'AI כשותף לטיוטה',
    subtitleHe: 'הוא לא ידבר בשבילכם. הוא יעזור לכם לנסח לפני שתדברו. חמש כרטיסיות.',
    minutes: 25,
  },
  {
    id: 'situations',
    number: 6,
    path: '/situations',
    shortHe: 'שלוש סיטואציות',
    titleHe: 'שלוש סיטואציות שכל מורה פוגש',
    subtitleHe: 'סכסוך בין תלמידים · שיחה קשה עם הורה · הצבת גבול בלי הסלמה. בלשוניות.',
    minutes: 35,
  },
  {
    id: 'personal',
    number: 7,
    path: '/personal',
    shortHe: 'השיחה שלכם',
    titleHe: 'השיחה הקשה שלכם',
    subtitleHe: 'בוחרים סיטואציה, מנסחים, יוצרים ארבעה כרטיסי שיחה אישיים',
    minutes: 30,
  },
  {
    id: 'closing',
    number: 8,
    path: '/closing',
    shortHe: 'סיכום',
    titleHe: 'סיכום',
    subtitleHe: 'ערכת השיחה: 4 שיעורים + 5 כרטיסיות פרומפט + 4 כרטיסי השיחה האישיים שלכם',
    minutes: 15,
  },
];

export const SECTION_BY_ID: Record<SectionId, SectionMeta> = SECTIONS.reduce(
  (acc, s) => { acc[s.id] = s; return acc; },
  {} as Record<SectionId, SectionMeta>,
);

export function getSectionIndex(id: SectionId): number {
  return SECTIONS.findIndex(s => s.id === id);
}

export function getNextSection(id: SectionId): SectionMeta | null {
  const i = getSectionIndex(id);
  return i >= 0 && i < SECTIONS.length - 1 ? SECTIONS[i + 1] : null;
}

export function getPrevSection(id: SectionId): SectionMeta | null {
  const i = getSectionIndex(id);
  return i > 0 ? SECTIONS[i - 1] : null;
}

export const TOTAL_MINUTES = SECTIONS.reduce((sum, s) => sum + s.minutes, 0);