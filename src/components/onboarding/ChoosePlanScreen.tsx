import { useState } from 'react';
import GlowOrbs from '../ui/GlowOrbs';
import ApertureIcon from '../ui/ApertureIcon';
import Btn from '../ui/Btn';
import PlanCard from './PlanCard';
import { PLAN_DEFS } from '../../data/demo';

interface Props {
  onChoose: (data: { plan: string; billing: string }) => void;
  onSkip: () => void;
}

export default function ChoosePlanScreen({ onChoose, onSkip }: Props) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [selected, setSelected] = useState('pro');

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '40px 24px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflowY: 'auto',
      }}
    >
      <GlowOrbs />

      {/* Logo */}
      <div
        style={{
          position: 'fixed',
          top: 24,
          left: 32,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          zIndex: 2,
        }}
      >
        <ApertureIcon size={26} glowing />
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 17,
            letterSpacing: '-0.03em',
          }}
        >
          Aperture
        </span>
      </div>

      <div
        className="fade-up"
        style={{ width: '100%', maxWidth: 920, position: 'relative', zIndex: 1, marginTop: 32 }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div
            style={{
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-bright)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 8,
            }}
          >
            Welcome to Aperture
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: '-0.02em',
            }}
          >
            Choose your monitoring plan
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: 14, marginTop: 10 }}>
            Start with a plan that fits your camera count. You can change it later.
          </p>
        </div>

        {/* Billing toggle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
          <div
            style={{
              display: 'flex',
              background: 'var(--surface)',
              border: '1px solid var(--border2)',
              borderRadius: 99,
              padding: 3,
            }}
          >
            {(['monthly', 'yearly'] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 99,
                  border: 'none',
                  background: billing === b ? 'var(--accent)' : 'transparent',
                  color: billing === b ? '#fff' : 'var(--text2)',
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'all 0.15s',
                }}
              >
                {b}
                {b === 'yearly' && (
                  <span style={{ marginLeft: 5, fontSize: 10, opacity: 0.85 }}>−20%</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
          {PLAN_DEFS.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              billing={billing}
              selected={selected === p.id}
              onSelect={() => setSelected(p.id)}
            />
          ))}
        </div>

        {/* Note */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 10,
            background: 'oklch(0.82 0.17 75 / 0.07)',
            border: '1px solid oklch(0.82 0.17 75 / 0.25)',
            fontSize: 12,
            color: 'var(--text2)',
            lineHeight: 1.5,
            marginTop: 18,
          }}
        >
          <strong style={{ color: 'var(--amber)' }}>Note —</strong> Final pricing will be confirmed
          after system benchmarking. All plans include a 14-day evaluation period.
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
          <Btn variant="subtle" onClick={onSkip}>
            Decide later
          </Btn>
          <Btn variant="primary" size="lg" onClick={() => onChoose({ plan: selected, billing })}>
            Continue →
          </Btn>
        </div>
      </div>
    </div>
  );
}
