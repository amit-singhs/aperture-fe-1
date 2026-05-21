import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import ApertureIcon from '../components/ui/ApertureIcon';
import { Toggle } from '../components/ui/Input';
import { DEMO_DEVICES } from '../data/demo';

export default function MobileScreen() {
  return (
    <div
      style={{
        flex: 1,
        overflow: 'auto',
        padding: '22px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <PageHeader title="Mobile Alert App" subtitle="Pair mobile devices to receive urgent camera alerts" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {/* App info */}
        <Card padding={22}>
          <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg,var(--accent) 0%,oklch(0.5 0.16 280) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px oklch(0.68 0.18 32 / 0.4)',
              }}
            >
              <ApertureIcon size={26} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em' }}>Aperture Mobile</div>
              <div style={{ fontSize: 11.5, color: 'var(--text3)' }}>iOS · Android · iPad</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
            {[
              'Real-time push for critical alerts',
              'Live camera previews on the go',
              'Acknowledge or escalate in one tap',
              'Quiet hours and custom rules',
            ].map((f) => (
              <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.4 }}>
                <span style={{ color: 'var(--accent)', fontSize: 10, marginTop: 3 }}>✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn variant="ghost" size="sm">Download for Android</Btn>
            <Btn variant="ghost" size="sm">Download for iOS</Btn>
          </div>
        </Card>

        {/* Pair device */}
        <Card padding={22}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Pair a new device</div>
          <div style={{ display: 'flex', gap: 14 }}>
            {/* QR mock */}
            <div style={{ width: 120, height: 120, borderRadius: 10, background: '#fff', padding: 8, flexShrink: 0 }}>
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'repeating-linear-gradient(0deg,#000 0,#000 5px,#fff 5px,#fff 10px),repeating-linear-gradient(90deg,#000 0,#000 5px,#fff 5px,#fff 10px)',
                  backgroundBlendMode: 'multiply',
                  position: 'relative',
                }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: 24, height: 24, background: '#000', border: '5px solid #fff' }} />
                <div style={{ position: 'absolute', top: 0, right: 0, width: 24, height: 24, background: '#000', border: '5px solid #fff' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: 24, height: 24, background: '#000', border: '5px solid #fff' }} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
              <div>
                <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5 }}>Pairing code</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 18, letterSpacing: '0.15em', color: 'var(--accent-bright)' }}>HV3K-9P2X</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 6, lineHeight: 1.4 }}>Scan QR or enter pairing code in the Aperture mobile app.</div>
              </div>
              <Btn variant="ghost" size="sm">↻ Regenerate</Btn>
            </div>
          </div>
        </Card>
      </div>

      {/* Active devices */}
      <Card padding={0}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14 }}>
            Active devices ({DEMO_DEVICES.length})
          </div>
          <Btn variant="ghost" size="sm">📨 Send test notification</Btn>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 100px 60px',
            gap: 14,
            padding: '10px 18px',
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            color: 'var(--text3)',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div>Device</div><div>Platform</div><div>Last active</div><div>Push</div><div />
        </div>
        {DEMO_DEVICES.map((d, i) => (
          <div
            key={d.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr 1fr 100px 60px',
              gap: 14,
              padding: '14px 18px',
              borderBottom: i < DEMO_DEVICES.length - 1 ? '1px solid var(--border)' : 'none',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ fontSize: 18, opacity: 0.7 }}>{d.platform === 'iOS' ? '📱' : '🤖'}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text)' }}>{d.name}</div>
            </div>
            <div><Badge color="muted">{d.platform}</Badge></div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)' }}>{d.lastActive}</div>
            <div>{d.push ? <Badge color="green">Enabled</Badge> : <Badge color="muted">Off</Badge>}</div>
            <div><Btn variant="plain" size="sm">⋯</Btn></div>
          </div>
        ))}
      </Card>

      {/* Notification prefs */}
      <Card padding={20}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Notification preferences</div>
        <Toggle label="Critical alerts" hint="Override silent mode and quiet hours" value={true} onChange={() => {}} />
        <Toggle label="High alerts" hint="Push immediately" value={true} onChange={() => {}} />
        <Toggle label="Medium alerts" hint="Push during active hours only" value={true} onChange={() => {}} />
        <Toggle label="Low alerts" hint="Daily digest only" value={false} onChange={() => {}} />
        <Toggle label="Quiet hours (10pm–7am)" hint="Suppress non-critical notifications" value={true} onChange={() => {}} />
      </Card>
    </div>
  );
}
