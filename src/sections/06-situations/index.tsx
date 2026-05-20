// ═══════════════════════════════════════════════════════════════════
// Section 06 — שלוש סיטואציות (35 min)
// Three NVC demos in a TAB interface (vs M05/M06's stacked layout).
// ═══════════════════════════════════════════════════════════════════
import React, { useState } from 'react';
import SectionShell from '@/components/SectionShell/SectionShell';
import { ALL_DEMOS } from '@/data/methods';
import type { TechniqueKey } from '@/types/module.types';
import SituationsIntro from './SituationsIntro';
import MethodDemo from './MethodDemo';
import styles from './index.module.scss';

const SituationsSection: React.FC = () => {
  const [active, setActive] = useState<TechniqueKey>(ALL_DEMOS[0].id);
  const demo = ALL_DEMOS.find(d => d.id === active)!;

  return (
    <SectionShell id="situations">
      <SituationsIntro />

      <div className={styles.tabBar} role="tablist" aria-label="שלוש סיטואציות">
        {ALL_DEMOS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={active === d.id}
            className={[styles.tab, active === d.id && styles.tabActive].filter(Boolean).join(' ')}
            onClick={() => setActive(d.id)}
          >
            <span className={styles.tabNum}>0{i + 1}</span>
            <span className={styles.tabName}>{d.nameHe}</span>
          </button>
        ))}
      </div>

      <div className={styles.demoBody} role="tabpanel" key={demo.id}>
        <MethodDemo demo={demo} index={ALL_DEMOS.indexOf(demo) + 1} />
      </div>
    </SectionShell>
  );
};

export default SituationsSection;