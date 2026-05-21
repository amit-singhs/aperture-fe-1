import { Textarea, Select } from '../../ui/Input';
import Btn from '../../ui/Btn';
import { PROMPT_CHIPS } from '../../../data/demo';
import type { OnboardingData } from '../../../types';

interface Props {
  data: OnboardingData;
  setData: (d: OnboardingData) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepContext({ data, setData, onNext, onBack }: Props) {
  const toggleChip = (c: string) => {
    const cur = data.watch || '';
    setData({
      ...data,
      watch: cur.includes(c)
        ? cur.replace(c + '. ', '').replace(c, '').trim()
        : cur
        ? cur + '. ' + c
        : c,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
          Tell the AI what to watch for
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginTop: 4 }}>
          Add context so the AI understands what is normal and what needs attention.
        </p>
      </div>

      <Textarea
        label="What does this camera normally show?"
        rows={3}
        placeholder="This camera points at the main shop entrance. The counter is visible on the left and the glass door is visible on the right."
        value={data.normalScene}
        onChange={(e) => setData({ ...data, normalScene: e.target.value })}
      />

      <Textarea
        label="What should the AI watch for?"
        rows={3}
        placeholder="Alert me if a person stands near the entrance after closing hours or if someone appears to force the door."
        value={data.watch}
        onChange={(e) => setData({ ...data, watch: e.target.value })}
      />

      <div>
        <div
          style={{
            fontSize: 10,
            color: 'var(--text3)',
            marginBottom: 7,
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Quick suggestions — tap to add
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {PROMPT_CHIPS.map((c) => {
            const active = (data.watch || '').includes(c);
            return (
              <button
                key={c}
                onClick={() => toggleChip(c)}
                style={{
                  padding: '5px 11px',
                  borderRadius: 99,
                  fontSize: 11,
                  background: active ? 'var(--accent2)' : 'var(--surface)',
                  border: `1px solid ${active ? 'oklch(0.68 0.18 32 / 0.45)' : 'var(--border2)'}`,
                  color: active ? 'var(--accent-bright)' : 'var(--text2)',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                + {c}
              </button>
            );
          })}
        </div>
      </div>

      <Textarea
        label="What should be ignored?"
        optional
        rows={2}
        placeholder="Ignore staff movement during business hours."
        value={data.ignore}
        onChange={(e) => setData({ ...data, ignore: e.target.value })}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Select
          label="Alert severity preference"
          value={data.severity || 'medium'}
          onChange={(e) => setData({ ...data, severity: e.target.value })}
          options={[
            { value: 'low', label: 'Low' },
            { value: 'medium', label: 'Medium' },
            { value: 'high', label: 'High' },
            { value: 'critical', label: 'Critical' },
          ]}
        />
        <input
          placeholder="Mon-Sat · 09:00 – 21:00"
          value={data.hours ?? ''}
          onChange={(e) => setData({ ...data, hours: e.target.value })}
          style={{
            padding: '10px 14px',
            background: 'var(--surface3)',
            border: '1px solid var(--border2)',
            borderRadius: 8,
            color: 'var(--text)',
            fontSize: 13,
            alignSelf: 'flex-end',
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <Btn variant="ghost" onClick={onBack}>← Back</Btn>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn variant="subtle">Save draft</Btn>
          <Btn variant="primary" size="lg" onClick={onNext}>Continue →</Btn>
        </div>
      </div>
    </div>
  );
}
