// ═══════════════════════════════════════════════════════════════════
// Section 01 — תקשורת מקרבת בכיתה (25 min)
// Why NVC matters for the teacher-student relationship + "you already
// use parts of this" reframe.
// ═══════════════════════════════════════════════════════════════════
import React from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import LearningCase from './LearningCase';
import PersonalReframe from './PersonalReframe';

const OpeningSection: React.FC = () => (
  <SectionShell id="opening">
    <LearningCase />
    <PersonalReframe />
  </SectionShell>
);

export default OpeningSection;