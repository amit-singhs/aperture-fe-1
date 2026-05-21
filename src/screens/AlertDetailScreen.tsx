import { useState } from 'react';
import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { SeverityBadge, StatusBadge } from '../components/ui/Badge';
import CamThumb from '../components/ui/CamThumb';
import { Textarea } from '../components/ui/Input';
import { DEMO_ALERTS, DEMO_CAMERAS } from '../data/demo';

interface Props {
  alertId: string;
  onBack: () => void;
  onCamOpen: (camId: string) => void;
}

export default function AlertDetailScreen({ alertId, onBack, onCamOpen }: Props) {
  const a = DEMO_ALERTS.find((x) => x.id === alertId) || DEMO_ALERTS[0];
  const cam = DEMO_CAMERAS.find((c) => c.id === a.cameraId);
  const [note, setNote] = useState('');

  const isCritOrHigh = a.severity === 'critical' || a.severity === 'high';

  return (
    <div
      style={{
        flex: 1,
        overflow: 'auto',
        padding: '18px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text3)' }}>
        <Btn variant="plain" size="sm" onClick={onBack}>← Alerts</Btn>
        <span>/</span>
        <span style={{ color: 'var(--text2)' }}>{a.event}</span>
      </div>

      {/* Alert banner */}
      <div
        style={{
          padding: '14px 18px',
          borderRadius: 12,
          background: isCritOrHigh ? 'oklch(0.65 0.22 18 / 0.10)' : 'oklch(0.82 0.17 75 / 0.10)',
          border: `1px solid ${isCritOrHigh ? 'oklch(0.65 0.22 18 / 0.35)' : 'oklch(0.82 0.17 75 / 0.35)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 5, flexWrap: 'wrap' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
              {a.event}
            </h2>
            <SeverityBadge s={a.severity} />
            <StatusBadge s={a.status} />
          </div>
          <p style={{ color: 'var(--text2)', fontSize: 12.5 }}>
            {a.cameraName} · {a.time} · {a.confidence}% confidence
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Btn variant="ghost" size="sm">False alarm</Btn>
          <Btn variant="ghost" size="sm">Dismiss</Btn>
          <Btn variant="ghost" size="sm">Acknowledge</Btn>
          <Btn variant="danger" size="sm">Escalate</Btn>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 14 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            <CamThumb label={cam?.id.toUpperCase() || 'CAM'} alert online big />
            <div style={{ padding: '10px 16px', fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Frame captured at {a.time}</span>
              <Btn variant="plain" size="sm" style={{ padding: 0 }}>⬇ Download evidence</Btn>
            </div>
          </Card>
          <Card padding={20}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.08em' }}>AI summary</div>
            <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>"{a.summary}"</p>
            <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
              <Badge color="green">{a.confidence}% confidence</Badge>
              <Badge color="muted">Model: aperture-vision-v1.2</Badge>
              <Badge color="muted">Latency 1.4s</Badge>
            </div>
          </Card>
          <Card padding={20}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Recommended action</div>
            <ul style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, paddingLeft: 18 }}>
              <li>Dispatch on-floor operator to inspect the area</li>
              <li>Notify ward supervisor for further verification</li>
              <li>Acknowledge once situation is contained</li>
            </ul>
          </Card>
          <Card padding={20}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Add internal note</div>
            <Textarea rows={3} placeholder="Internal note about this alert…" value={note} onChange={(e) => setNote(e.target.value)} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
              <Btn variant="primary" size="sm">Save note</Btn>
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card padding={18}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.08em' }}>Camera context</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{cam?.name}</span>
              <Btn variant="plain" size="sm" onClick={() => cam && onCamOpen(cam.id)} style={{ padding: 0, fontSize: 11 }}>
                Open camera →
              </Btn>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5, marginBottom: 10 }}>{cam?.desc}</div>
            <div style={{ height: 1, background: 'var(--border)', margin: '10px 0' }} />
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 6, letterSpacing: '0.08em' }}>Watch rules</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{cam?.watch}</div>
          </Card>
          <Card padding={18}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 10, letterSpacing: '0.08em' }}>Notification trail</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <span style={{ color: 'var(--green)' }}>✓</span>
                <span style={{ color: 'var(--text)' }}>Push sent to 2 devices</span>
                <span style={{ color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: 10, marginLeft: 'auto' }}>{a.time}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <span style={{ color: 'var(--green)' }}>✓</span>
                <span style={{ color: 'var(--text)' }}>Email to alex@acme.com</span>
                <span style={{ color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: 10, marginLeft: 'auto' }}>{a.time}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <span style={{ color: 'var(--text3)' }}>○</span>
                <span style={{ color: 'var(--text2)' }}>SMS not configured</span>
              </div>
            </div>
          </Card>
          <Card padding={18}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 10, letterSpacing: '0.08em' }}>Event timeline</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 11.5, color: 'var(--text2)' }}>
              <div><span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{a.time}</span> · Alert raised</div>
              <div><span style={{ color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{a.time}</span> · Notifications dispatched</div>
              <div><span style={{ color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>—</span> · Awaiting acknowledgement</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
