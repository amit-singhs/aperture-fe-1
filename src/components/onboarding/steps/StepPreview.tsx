import Card from '../../ui/Card';
import Btn from '../../ui/Btn';
import Badge from '../../ui/Badge';
import CamThumb from '../../ui/CamThumb';
import type { OnboardingData } from '../../../types';

interface Props {
  data: OnboardingData;
  onNext: () => void;
  onBack: () => void;
}

export default function StepPreview({ data, onNext, onBack }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
          Confirm camera view
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginTop: 4 }}>
          Make sure this is the correct camera before activating AI monitoring.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border2)' }}>
          <CamThumb label={data.camName || 'CAM-01'} big />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Card padding={16}>
            <div
              style={{
                fontSize: 10,
                fontFamily: 'var(--font-mono)',
                color: 'var(--text3)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 6,
              }}
            >
              Camera
            </div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{data.camName || 'Untitled Camera'}</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 3 }}>{data.camLoc || 'No location'}</div>
          </Card>
          <Card padding={16}>
            <div
              style={{
                fontSize: 10,
                fontFamily: 'var(--font-mono)',
                color: 'var(--text3)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 8,
              }}
            >
              Connection
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--text2)' }}>Quality</span>
              <Badge color="green">1080p · 25fps</Badge>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: 'var(--text2)' }}>Captured</span>
              <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                {new Date().toTimeString().slice(0, 8)}
              </span>
            </div>
          </Card>
          <Btn variant="ghost" fullWidth>📷 Capture again</Btn>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Btn variant="ghost" onClick={onBack}>← Back to camera details</Btn>
        <Btn variant="primary" size="lg" onClick={onNext}>This preview is correct →</Btn>
      </div>
    </div>
  );
}
