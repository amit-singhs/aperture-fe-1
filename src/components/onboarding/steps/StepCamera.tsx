import { useState } from 'react';
import { Input, Select } from '../../ui/Input';
import Btn from '../../ui/Btn';
import type { OnboardingData } from '../../../types';

type ConnState = 'connecting' | 'connected' | 'auth_failed' | 'unreachable' | 'timeout' | 'invalid' | null;

const CONN_MAP: Record<NonNullable<ConnState>, { ic: string; color: string; t: string; s: string }> = {
  connecting: { ic: '⏱', color: 'var(--accent)', t: 'Connecting…', s: 'Reaching camera through RTSP stream' },
  connected: { ic: '✓', color: 'var(--green)', t: 'Connected successfully', s: 'Camera is reachable. Stream is healthy. 1080p · 25fps detected.' },
  auth_failed: { ic: '✕', color: 'var(--red)', t: 'Authentication failed', s: 'Username or password is incorrect.' },
  unreachable: { ic: '⚠', color: 'var(--red)', t: 'Camera not reachable from internet', s: 'Aperture cannot reach this camera. Verify it is internet-accessible.' },
  timeout: { ic: '⏱', color: 'var(--amber)', t: 'Stream timeout', s: 'The connection opened but no frames arrived within 10s.' },
  invalid: { ic: '✕', color: 'var(--red)', t: 'Invalid RTSP URL', s: 'The URL format does not appear to be a valid RTSP stream.' },
};

function ConnTest({ state }: { state: ConnState }) {
  if (!state) return null;
  const c = CONN_MAP[state];
  return (
    <div
      className="fade-in"
      style={{
        padding: 12,
        borderRadius: 10,
        background: 'var(--surface3)',
        border: `1px solid ${c.color}55`,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 8,
          background: `${c.color}25`,
          border: `1px solid ${c.color}55`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: c.color,
          fontSize: 14,
          flexShrink: 0,
        }}
      >
        {c.ic}
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: c.color }}>{c.t}</div>
        <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{c.s}</div>
      </div>
    </div>
  );
}

interface Props {
  data: OnboardingData;
  setData: (d: OnboardingData) => void;
  onNext: () => void;
  onBack: (() => void) | null;
}

export default function StepCamera({ data, setData, onNext, onBack }: Props) {
  const [test, setTest] = useState<ConnState>(null);

  const runTest = () => {
    setTest('connecting');
    setTimeout(() => setTest('connected'), 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
          Connect your first RTSP camera
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginTop: 4 }}>
          Your camera must be reachable from the internet through RTSP.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Input
            label="Camera name"
            placeholder="Shop Entrance Camera"
            value={data.camName}
            onChange={(e) => setData({ ...data, camName: e.target.value })}
          />
          <Input
            label="Camera location"
            placeholder="Main entrance facing the reception counter"
            value={data.camLoc}
            onChange={(e) => setData({ ...data, camLoc: e.target.value })}
          />
          <Input
            label="RTSP URL"
            sensitive
            masked
            placeholder="rtsp://username:password@camera-domain:554/stream"
            value={data.rtsp}
            onChange={(e) => setData({ ...data, rtsp: e.target.value })}
            hint="Must be reachable from the public internet."
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Input
              label="Username"
              optional
              placeholder="admin"
              value={data.user}
              onChange={(e) => setData({ ...data, user: e.target.value })}
            />
            <Input
              label="Password"
              type="password"
              sensitive
              optional
              placeholder="••••••••"
              value={data.pwd}
              onChange={(e) => setData({ ...data, pwd: e.target.value })}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Select
              label="Vendor / NVR"
              optional
              value={data.vendor}
              onChange={(e) => setData({ ...data, vendor: e.target.value })}
              options={[
                { value: '', label: 'Select…' },
                'Hikvision',
                'Dahua',
                'Axis',
                'Reolink',
                'Bosch',
                'Other',
              ]}
            />
            <Select
              label="Timezone"
              value={data.tz}
              onChange={(e) => setData({ ...data, tz: e.target.value })}
              options={[
                'Asia/Kolkata',
                'America/New_York',
                'America/Los_Angeles',
                'Europe/London',
                'Asia/Singapore',
                'Australia/Sydney',
              ]}
            />
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginTop: 4 }}>
            <Btn variant="ghost" onClick={runTest}>
              {test === 'connecting' ? 'Testing…' : '⚡ Test connection'}
            </Btn>
            <span style={{ fontSize: 12, color: 'var(--text3)', cursor: 'pointer' }}>
              Need help finding RTSP URL? →
            </span>
          </div>
          <ConnTest state={test} />
        </div>

        {/* Side info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              padding: 14,
              borderRadius: 12,
              background: 'oklch(0.72 0.15 245 / 0.07)',
              border: '1px solid oklch(0.72 0.15 245 / 0.28)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 16 }}>🌐</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--blue)' }}>RTSP requirement</span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>
              Camera/NVR must be internet-accessible. Private LAN-only cameras are not supported in V1.
            </p>
            <ul style={{ fontSize: 11, color: 'var(--text3)', lineHeight: 1.7, paddingLeft: 14, marginTop: 6 }}>
              <li>Static IP or DDNS</li>
              <li>RTSP port forwarded (default 554)</li>
              <li>Strong unique password</li>
            </ul>
          </div>
          <div
            style={{
              padding: 12,
              borderRadius: 12,
              background: 'oklch(0.82 0.17 75 / 0.07)',
              border: '1px solid oklch(0.82 0.17 75 / 0.25)',
              fontSize: 11.5,
              color: 'var(--text2)',
              lineHeight: 1.5,
            }}
          >
            <strong style={{ color: 'var(--amber)' }}>🔒 Security —</strong> Your password is encrypted
            and cannot be viewed again after saving. You may only replace or delete it.
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {onBack ? (
          <Btn variant="ghost" onClick={onBack}>← Back</Btn>
        ) : (
          <span />
        )}
        <Btn variant="primary" size="lg" onClick={onNext} disabled={test !== 'connected'}>
          Save & continue →
        </Btn>
      </div>
    </div>
  );
}
