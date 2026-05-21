import { useState } from 'react';
import Badge from '../ui/Badge';
import type { Plan } from '../../types';

interface Props {
  plan: Plan;
  selected: boolean;
  onSelect: () => void;
  billing: 'monthly' | 'yearly';
}

export default function PlanCard({ plan, selected, onSelect, billing }: Props) {
  const [hov, setHov] = useState(false);
  const price = billing === 'yearly' ? plan.yearly : plan.price;

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onSelect}
      style={{
        padding: 20,
        borderRadius: 14,
        cursor: 'pointer',
        position: 'relative',
        border: `1px solid ${selected ? 'var(--accent)' : hov ? 'var(--border2)' : 'var(--border)'}`,
        background: selected ? 'oklch(0.68 0.18 32 / 0.07)' : 'var(--surface)',
        transition: 'all 0.2s',
        transform: hov || selected ? 'translateY(-2px)' : 'none',
        boxShadow: selected ? '0 0 20px oklch(0.68 0.18 32 / 0.12)' : 'none',
      }}
    >
      {plan.highlight && (
        <div style={{ position: 'absolute', top: 10, right: 10 }}>
          <Badge color="accent">Most Popular</Badge>
        </div>
      )}

      <div
        style={{
          fontSize: 11,
          fontFamily: 'var(--font-mono)',
          color: selected ? 'var(--accent-bright)' : 'var(--text2)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: 8,
        }}
      >
        {plan.name}
      </div>

      {price != null ? (
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22 }}>$</span>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            {price}
          </span>
          <span style={{ color: 'var(--text3)', fontSize: 11 }}>
            /{billing === 'yearly' ? 'mo · billed yearly' : 'mo'}
          </span>
        </div>
      ) : (
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 28,
            paddingTop: 4,
          }}
        >
          Custom
        </div>
      )}

      <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6, lineHeight: 1.5 }}>
        {plan.desc}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 14, marginBottom: 14 }}>
        {plan.features.map((f) => (
          <div
            key={f}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
              fontSize: 12,
              color: 'var(--text2)',
              lineHeight: 1.4,
            }}
          >
            <span style={{ color: 'var(--accent)', fontSize: 10, marginTop: 2 }}>✓</span>
            <span>{f}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: '8px',
          borderRadius: 8,
          textAlign: 'center',
          fontSize: 12,
          fontWeight: 500,
          border: `1px solid ${selected ? 'oklch(0.68 0.18 32 / 0.5)' : 'var(--border)'}`,
          color: selected ? 'var(--accent-bright)' : 'var(--text2)',
          background: selected ? 'var(--accent2)' : 'transparent',
        }}
      >
        {selected
          ? '✓ Selected'
          : plan.id === 'critical'
          ? 'Contact Sales'
          : `Choose ${plan.name}`}
      </div>
    </div>
  );
}
