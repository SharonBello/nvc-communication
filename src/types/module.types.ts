// ═══════════════════════════════════════════════════════════════════
// M07 · Type definitions
// ═══════════════════════════════════════════════════════════════════

export type SectionId =
  | 'opening'
  | 'script'
  | 'fourSteps'
  | 'break'
  | 'ai'
  | 'situations'
  | 'personal'
  | 'closing';

export interface SectionMeta {
  id:          SectionId;
  number:      number;
  path:        string;
  shortHe:     string;
  titleHe:     string;
  subtitleHe:  string;
  minutes:     number;
}

/** The 3 NVC situations the workshop teaches */
export type TechniqueKey = 'conflict' | 'parent' | 'limits';

/** Age tier for the teacher's own class */
export type AgeTier = 'elementary' | 'middle' | 'high';

export interface CustomTopic {
  subject:  string;
  grade:    string;
  ageTier:  AgeTier;
  topic:    string;
  context?: string;
}

export interface SectionProgress {
  visited:     boolean;
  completed:   boolean;
  completedAt: number | null;
}

export interface ModuleProgress {
  sections:           Record<SectionId, SectionProgress>;
  customTopic:        CustomTopic | null;
  personalTechnique:  TechniqueKey | null;
}

/** The teacher's own 4-step NVC translation for their specific conversation */
export interface PersonalNVCCard {
  observationHe: string;
  feelingHe:     string;
  needHe:        string;
  requestHe:     string;
}