import { Fragment } from 'react';
import { ONBOARDING_STEPS } from '../../data/demo';

interface Props {
  current: number;
}

export default function Stepper({ current }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap' }}>
      {ONBOARDING_STEPS.map((s, i) => {
        const isDone = current > i;
        const isActive = current === i;
        return (
          <Fragment key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDone || isActive ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${isDone || isActive ? 'var(--accent)' : 'var(--border2)'}`,
                  fontSize: 10,
                  fontWeight: 600,
                  color: isDone || isActive ? '#fff' : 'var(--text3)',
                  fontFamily: 'var(--font-mono)',
                  boxShadow: isActive ? '0 0 10px oklch(0.68 0.18 32 / 0.4)' : 'none',
                  transition: 'all 0.25s',
                  flexShrink: 0,
                }}
              >
                {isDone ? '✓' : i + 1}
              </div>
              <span
                style={{
                  fontSize: 11.5,
                  color: isActive ? 'var(--text)' : isDone ? 'var(--text2)' : 'var(--text3)',
                  fontWeight: isActive ? 500 : 400,
                  whiteSpace: 'nowrap',
                }}
              >
                {s}
              </span>
            </div>
            {i < ONBOARDING_STEPS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: isDone ? 'oklch(0.68 0.18 32 / 0.5)' : 'var(--border)',
                  margin: '0 10px',
                  minWidth: 14,
                  transition: 'background 0.3s',
                }}
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
