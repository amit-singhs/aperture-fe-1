import Card from '../../ui/Card';
import Btn from '../../ui/Btn';
import ApertureIcon from '../../ui/ApertureIcon';
import type { OnboardingData } from '../../../types';

interface Props {
  data: OnboardingData;
  onFinish: () => void;
  onAddAnother: () => void;
}

export default function StepDone({ data, onFinish, onAddAnother }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18,
        textAlign: 'center',
      }}
    >
      {/* Animated icon */}
      <div style={{ position: 'relative', width: 76, height: 76, marginBottom: 4 }}>
        <div
          className="animate-ripple"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'oklch(0.68 0.18 32 / 0.18)',
          }}
        />
        <div
          className="animate-ripple"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'oklch(0.68 0.18 32 / 0.18)',
            animationDelay: '0.5s',
          }}
        />
        <div
          style={{
            position: 'relative',
            width: 76,
            height: 76,
            borderRadius: '50%',
            background: 'oklch(0.68 0.18 32 / 0.12)',
            border: '1px solid oklch(0.68 0.18 32 / 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ApertureIcon size={38} glowing />
        </div>
      </div>

      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.02em' }}>
          Your first camera is ready
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginTop: 6, maxWidth: 420 }}>
          Aperture is now monitoring{' '}
          <strong style={{ color: 'var(--text)' }}>{data.camName || 'your camera'}</strong> based on
          your selected rules.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          width: '100%',
          maxWidth: 480,
          marginTop: 4,
        }}
      >
        <Card padding={14}>
          <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Camera</div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{data.camName || 'Camera 1'}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{data.camLoc || 'No location'}</div>
        </Card>
        <Card padding={14}>
          <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Plan</div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4, textTransform: 'capitalize' }}>{data.plan || 'pro'}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{data.billing || 'monthly'} billing</div>
        </Card>
        <Card padding={14}>
          <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Frequency</div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>Every {data.normalInt || '60 sec'}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>Alert mode {data.alertInt || '30 sec'}</div>
        </Card>
        <Card padding={14}>
          <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Severity</div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4, textTransform: 'capitalize' }}>{data.severity || 'medium'}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>Cooldown {data.cooldown || '5 min'}</div>
        </Card>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
        <Btn variant="ghost" onClick={onAddAnother}>+ Add another camera</Btn>
        <Btn variant="ghost">📱 Set up mobile alerts</Btn>
        <Btn variant="primary" size="lg" onClick={onFinish}>Go to dashboard →</Btn>
      </div>
    </div>
  );
}
