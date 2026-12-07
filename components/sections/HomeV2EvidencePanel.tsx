import HomeV2PanelShell from '@/components/sections/HomeV2PanelShell';
import type { HomeV2EvidencePanel as EvidenceCopy } from '@/lib/i18n/copy/home/home-v2';

type HomeV2EvidencePanelProps = {
  evidence: EvidenceCopy;
  className?: string;
};

/** Intensidad cualitativa: semana 1 más pesada → última más quieta. Sin dígitos visibles. */
function weekIntensity(index: number, total: number): number {
  if (total <= 1) return 1;
  const min = 0.28;
  return Math.max(min, 1 - (index / (total - 1)) * (1 - min));
}

/** Chequeo semanal: intensidad suave, no dashboard de barras. */
export default function HomeV2EvidencePanel({
  evidence,
  className = '',
}: HomeV2EvidencePanelProps) {
  const weekCount = evidence.bars.length;

  return (
    <HomeV2PanelShell
      title={evidence.chromeTitle}
      size="moment"
      className={`home-v2-evidence ${className}`.trim()}
      ariaLabel={evidence.ariaLabel}
    >
      <div className="home-v2-evidence__head">
        <div className="home-v2-evidence__scale">
          <span className="home-v2-evidence__scale-name">{evidence.scaleName}</span>
          <span className="home-v2-evidence__scale-range">{evidence.scaleRange}</span>
        </div>
      </div>

      <div className="home-v2-evidence__current">
        <div>
          <span className="home-v2-evidence__kicker">{evidence.currentLabel}</span>
          <p className="home-v2-evidence__value">{evidence.currentValue}</p>
        </div>
        <div>
          <span className="home-v2-evidence__kicker">{evidence.trendLabel}</span>
          <p className="home-v2-evidence__trend">{evidence.trend}</p>
        </div>
      </div>

      <ol
        className="home-v2-evidence__weeks"
        aria-label={evidence.bars.map((bar) => bar.label).join(', ')}
      >
        {evidence.bars.map((bar, index) => {
          const intensity = weekIntensity(index, weekCount);
          return (
            <li
              key={`${bar.label}-${index}`}
              className="home-v2-evidence__week"
              style={{ '--home-v2-i': index, '--home-v2-intensity': intensity } as React.CSSProperties}
            >
              <span className="home-v2-evidence__pulse" aria-hidden="true" />
              <span className="home-v2-evidence__week-label">{bar.label}</span>
            </li>
          );
        })}
      </ol>

      <div className="home-v2-evidence__insight">
        <span className="home-v2-evidence__kicker">{evidence.insightLabel}</span>
        <p className="home-v2-evidence__insight-text">{evidence.insight}</p>
      </div>

      <p className="home-v2-evidence__disclaimer">{evidence.disclaimer}</p>
    </HomeV2PanelShell>
  );
}
