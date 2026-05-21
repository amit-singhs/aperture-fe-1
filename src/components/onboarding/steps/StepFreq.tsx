import Card from '../../ui/Card';
import Btn from '../../ui/Btn';
import { Toggle } from '../../ui/Input';
import type { OnboardingData } from '../../../types';

function SegRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 500,
          color: 'var(--text2)',
          fontFamily: 'var(--font-mono)',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: 'flex',
          background: 'var(--surface3)',
          border: '1px solid var(--border2)',
          borderRadius: 10,
          padding: 3,
          gap: 0,
        }}
      >
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            style={{
              flex: 1,
              padding: '8px 10px',
              borderRadius: 7,
              border: 'none',
              background: value === o ? 'var(--accent)' : 'transparent',
              color: value === o ? '#fff' : 'var(--text2)',
              fontSize: 12,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              transition: 'all 0.15s',
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

interface Props {
  data: OnboardingData;
  setData: (d: OnboardingData) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepFreq({ data, setData, onNext, onBack }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
          Choose monitoring frequency
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginTop: 4 }}>
          Faster checks provide quicker alerts but consume more plan usage.
        </p>
      </div>

      <Card padding={22} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <SegRow
          label="Normal check interval"
          options={['60 sec', '2 min', '5 min']}
          value={data.normalInt || '60 sec'}
          onChange={(v) => setData({ ...data, normalInt: v })}
        />
        <SegRow
          label="Alert mode interval"
          options={['15 sec', '30 sec', '60 sec']}
          value={data.alertInt || '30 sec'}
          onChange={(v) => setData({ ...data, alertInt: v })}
        />
        <SegRow
          label="Alert cooldown"
          options={['2 min', '5 min', '10 min', '30 min']}
          value={data.cooldown || '5 min'}
          onChange={(v) => setData({ ...data, cooldown: v })}
        />
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
          <Toggle
            label="Enable motion pre-filter"
            hint="Recommended. Reduces unnecessary AI checks when the scene is unchanged."
            value={data.motion !== false}
            onChange={(v) => setData({ ...data, motion: v })}
          />
        </div>
      </Card>

      <div
        style={{
          padding: 12,
          borderRadius: 10,
          background: 'oklch(0.72 0.13 195 / 0.08)',
          border: '1px solid oklch(0.72 0.13 195 / 0.28)',
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--teal)', marginBottom: 3 }}>
          ✦ Recommended for most cameras
        </div>
        <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>
          Normal check every <strong style={{ color: 'var(--text)' }}>60 seconds</strong>, alert
          mode every <strong style={{ color: 'var(--text)' }}>30 seconds</strong>, alert cooldown{' '}
          <strong style={{ color: 'var(--text)' }}>5 minutes</strong>.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Btn variant="ghost" onClick={onBack}>← Back</Btn>
        <Btn variant="primary" size="lg" onClick={onNext}>Activate monitoring →</Btn>
      </div>
    </div>
  );
}
