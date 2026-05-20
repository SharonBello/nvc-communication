// ═══════════════════════════════════════════════════════════════════
// Section 02 — הסקריפט (20 min)
//
// Three-phase live exercise:
//   1. NAME — pick a conversation you know is coming this week
//   2. DEFAULT — write what you'd USUALLY say
//   3. NVC — rewrite the same conversation in 4 steps
//
// Comparison reveals the gap. Same "watch the gap" rhythm as M06,
// applied to communication.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import ScriptIntro from './ScriptIntro';
import ScriptExercise from './ScriptExercise';
import ScriptReflection from './ScriptReflection';

const ScriptSection: React.FC = () => (
  <SectionShell id="script">
    <ScriptIntro />
    <ScriptExercise />
    <ScriptReflection />
  </SectionShell>
);

export default ScriptSection;