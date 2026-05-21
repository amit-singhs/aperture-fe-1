import { useState } from 'react';
import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import Tabs from '../components/ui/Tabs';
import Badge from '../components/ui/Badge';
import { SeverityBadge, StatusBadge } from '../components/ui/Badge';
import CamThumb from '../components/ui/CamThumb';
import PulsingDot from '../components/ui/PulsingDot';
import EmptyState from '../components/ui/EmptyState';
import AlertRow from './AlertRow';
import { DEMO_CAMERAS, DEMO_LOGS, DEMO_ALERTS } from '../data/demo';

interface Props {
  camId: string;
  onBack: () => void;
  onAlertOpen: (alertId: string) => void;
}

export default function CameraDetailScreen({ camId, onBack, onAlertOpen }: Props) {
  const cam = DEMO_CAMERAS.find((c) => c.id === camId) || DEMO_CAMERAS[0];
  const [tab, setTab] = useState('overview');
  const camLogs = DEMO_LOGS.filter((l) => l.cameraName === cam.name);
  const camAlerts = DEMO_ALERTS.filter((a) => a.cameraId === cam.id);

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
        <Btn variant="plain" size="sm" onClick={onBack}>← Cameras</Btn>
        <span>/</span>
        <span style={{ color: 'var(--text2)' }}>{cam.name}</span>
      </div>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 5, flexWrap: 'wrap' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
              {cam.name}
            </h2>
            <StatusBadge s={cam.status} />
            {cam.alert && <Badge color="red">⚠ ACTIVE ALERT</Badge>}
          </div>
          <p style={{ color: 'var(--text2)', fontSize: 12.5 }}>
            {cam.location} · {cam.id.toUpperCase()} · {cam.vendor}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn variant="ghost" size="sm">
            {cam.status === 'paused' ? 'Resume monitoring' : 'Pause monitoring'}
          </Btn>
          <Btn variant="ghost" size="sm">⚡ Test connection</Btn>
          <Btn variant="primary" size="sm">Edit rules</Btn>
        </div>
      </div>

      <Tabs
        tabs={[
          { id: 'overview', label: 'Overview' },
          { id: 'preview', label: 'Preview' },
          { id: 'logs', label: 'AI Logs', count: camLogs.length },
          { id: 'alerts', label: 'Alerts', count: camAlerts.length },
          { id: 'context', label: 'Context & Rules' },
          { id: 'security', label: 'Credentials' },
        ]}
        active={tab}
        onChange={setTab}
      />

      {/* Overview */}
      {tab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            <CamThumb label={cam.id.toUpperCase()} alert={cam.alert} online={cam.status === 'online'} big />
            <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)' }}>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
                Last frame: {cam.lastFrame} · Last AI check: {cam.lastCheck}
              </div>
              {cam.status === 'online' && (
                <Badge color="teal">
                  <PulsingDot color="var(--teal)" />&nbsp;LIVE
                </Badge>
              )}
            </div>
          </Card>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Card padding={14}><div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase' }}>Status</div><div style={{ fontSize: 14, fontWeight: 600, marginTop: 6, textTransform: 'capitalize' }}>{cam.status}</div></Card>
            <Card padding={14}><div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase' }}>Interval</div><div style={{ fontSize: 14, fontWeight: 600, marginTop: 6 }}>Every {cam.interval}</div></Card>
            <Card padding={14}><div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase' }}>AI Latency</div><div style={{ fontSize: 14, fontWeight: 600, marginTop: 6, color: 'var(--teal)' }}>1.2s</div></Card>
            <Card padding={14}><div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase' }}>Severity</div><div style={{ marginTop: 6 }}><SeverityBadge s={cam.severity} /></div></Card>
            <Card padding={14} style={{ gridColumn: 'span 2' }}>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 6 }}>Latest AI observation</div>
              {camLogs[0] ? (
                <>
                  <div style={{ fontSize: 12.5, color: 'var(--text)', lineHeight: 1.5 }}>"{camLogs[0].desc}"</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                    <Badge color="muted">{camLogs[0].time}</Badge>
                    <Badge color="green">{camLogs[0].confidence}% conf</Badge>
                    {camLogs[0].event && <Badge color="amber">{camLogs[0].event}</Badge>}
                  </div>
                </>
              ) : (
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>No observations yet</div>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* Preview */}
      {tab === 'preview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            <CamThumb label={cam.id.toUpperCase()} alert={cam.alert} online={cam.status === 'online'} big />
            <div style={{ padding: '12px 16px', display: 'flex', gap: 10, borderTop: '1px solid var(--border)' }}>
              <Btn variant="ghost" size="sm">📷 Capture latest frame</Btn>
              <Btn variant="ghost" size="sm">⬇ Download</Btn>
            </div>
          </Card>
          <Card padding={18}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, marginBottom: 12 }}>Last 10 AI descriptions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 340, overflow: 'auto' }}>
              {camLogs.slice(0, 10).map((l) => (
                <div key={l.id} style={{ padding: '9px 12px', background: 'var(--surface3)', borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text)', lineHeight: 1.4 }}>{l.desc}</div>
                  <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginTop: 4 }}>{l.time} · {l.confidence}% · {l.latency}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Logs */}
      {tab === 'logs' && (
        <Card padding={0}>
          {camLogs.length === 0 ? (
            <EmptyState icon="≡" title="No logs yet" sub="Logs will appear here as the AI analyzes frames." />
          ) : (
            camLogs.map((l, i) => (
              <div
                key={l.id}
                style={{
                  padding: '12px 18px',
                  borderBottom: i < camLogs.length - 1 ? '1px solid var(--border)' : 'none',
                  display: 'grid',
                  gridTemplateColumns: '90px 1fr 120px 80px',
                  gap: 14,
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)' }}>{l.time}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text)', lineHeight: 1.4 }}>{l.desc}</div>
                <div>{l.event ? <Badge color="amber">{l.event}</Badge> : <span style={{ fontSize: 11, color: 'var(--text3)' }}>—</span>}</div>
                <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: l.confidence > 90 ? 'var(--teal)' : 'var(--text2)' }}>{l.confidence}%</div>
              </div>
            ))
          )}
        </Card>
      )}

      {/* Alerts */}
      {tab === 'alerts' && (
        camAlerts.length === 0 ? (
          <EmptyState icon="△" title="No alerts yet" sub="Alerts triggered for this camera will appear here." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {camAlerts.map((a) => (
              <AlertRow key={a.id} a={a} onClick={() => onAlertOpen(a.id)} />
            ))}
          </div>
        )
      )}

      {/* Context */}
      {tab === 'context' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Card padding={20}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.08em' }}>Normal scene description</div>
            <p style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{cam.desc}</p>
          </Card>
          <Card padding={20}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.08em' }}>Watch for</div>
            <p style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{cam.watch}</p>
          </Card>
          <Card padding={20}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.08em' }}>Ignore rules</div>
            <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{cam.ignore || '—'}</p>
          </Card>
          <Card padding={20}>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.08em' }}>Severity preference</div>
            <SeverityBadge s={cam.severity} />
            <div style={{ height: 1, background: 'var(--border)', margin: '14px 0' }} />
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn variant="ghost" size="sm">Test prompt on latest frame</Btn>
              <Btn variant="subtle" size="sm">Reset to default</Btn>
            </div>
          </Card>
        </div>
      )}

      {/* Security */}
      {tab === 'security' && (
        <Card padding={22} style={{ maxWidth: 680 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Camera credentials</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'RTSP URL', value: 'rtsp://••••••••@cam.acme-health.io:554/main' },
              { label: 'Username', value: 'admin' },
              { label: 'Password', value: '••••••••••••' },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 4 }}>{item.label}</div>
                <div style={{ padding: '9px 12px', background: 'var(--surface3)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 12, color: item.label === 'Password' ? 'var(--text3)' : 'var(--text2)' }}>{item.value}</div>
              </div>
            ))}
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>Credentials last updated 14 days ago.</div>
          </div>
          <div style={{ height: 1, background: 'var(--border)', margin: '16px 0' }} />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Btn variant="ghost" size="sm">Update credentials</Btn>
            <Btn variant="ghost" size="sm">Test connection</Btn>
            <Btn variant="subtle" size="sm" style={{ color: 'var(--red)' }}>Delete credentials</Btn>
          </div>
          <div style={{ marginTop: 14, padding: 12, borderRadius: 8, background: 'oklch(0.82 0.17 75 / 0.07)', border: '1px solid oklch(0.82 0.17 75 / 0.25)', fontSize: 11.5, color: 'var(--text2)', lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--amber)' }}>🔒 Security —</strong> For your safety, saved camera passwords cannot be viewed again. You may only replace or delete them.
          </div>
        </Card>
      )}
    </div>
  );
}
