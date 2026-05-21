import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import KPI from '../components/ui/KPI';
import PageHeader from '../components/ui/PageHeader';
import CamThumb from '../components/ui/CamThumb';
import ApertureIcon from '../components/ui/ApertureIcon';
import { SeverityBadge, StatusBadge } from '../components/ui/Badge';
import { useTicker } from '../hooks/useTicker';
import { DEMO_ALERTS, DEMO_CAMERAS } from '../data/demo';
import type { NavId } from '../types';

interface Props {
  onNav: (id: NavId) => void;
  plan: string;
  hasCameras: boolean;
  onAddCamera: () => void;
}

export default function DashboardScreen({ onNav, plan, hasCameras, onAddCamera }: Props) {
  const checks = useTicker(11248, 12, 3000);
  const planLimit = plan === 'starter' ? 3 : plan === 'critical' ? 50 : 15;
  const cams = hasCameras ? DEMO_CAMERAS : [];
  const online = cams.filter((c) => c.status === 'online').length;
  const offline = cams.filter((c) => c.status === 'offline').length;
  const newAlerts = hasCameras ? DEMO_ALERTS.filter((a) => a.status === 'new').length : 0;
  const recent = hasCameras ? DEMO_ALERTS.slice(0, 5) : [];

  if (!hasCameras) {
    return (
      <div
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '22px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <PageHeader
          title="Welcome to Aperture"
          subtitle="Let's get your first camera connected to start monitoring."
          actions={
            <Btn variant="primary" size="sm" onClick={onAddCamera}>
              + Add camera
            </Btn>
          }
        />
        <div
          className="fade-up"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}
        >
          <KPI label="Active cameras" value={`0/0`} sub={`of ${planLimit}`} color="var(--text3)" icon="◉" />
          <KPI label="Alerts today" value="0" sub="need attention" color="var(--text3)" icon="△" />
          <KPI label="Cameras offline" value="0" color="var(--text3)" icon="⌀" />
          <KPI label="Plan usage" value="0%" sub={`0 of ${planLimit} cams`} color="var(--text3)" icon="◆" />
        </div>
        <Card padding={0} className="fade-up">
          <div
            style={{
              padding: '56px 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                position: 'relative',
                width: 84,
                height: 84,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background: 'oklch(0.68 0.18 32 / 0.08)',
                  border: '1px solid oklch(0.68 0.18 32 / 0.25)',
                }}
              />
              <ApertureIcon size={42} glowing />
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: '-0.02em',
              }}
            >
              No cameras added
            </div>
            <div style={{ fontSize: 13, color: 'var(--text2)', maxWidth: 460, lineHeight: 1.55 }}>
              Connect an internet-accessible RTSP camera, describe what to watch for in plain English,
              and Aperture will start monitoring within minutes.
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <Btn variant="primary" size="md" onClick={onAddCamera}>
                + Add your first camera
              </Btn>
              <Btn variant="ghost" size="md" onClick={() => onNav('support')}>
                View setup guide
              </Btn>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3,1fr)',
                gap: 12,
                marginTop: 22,
                width: '100%',
                maxWidth: 620,
                textAlign: 'left',
              }}
            >
              {[
                { i: '◉', t: 'Bring any RTSP camera', d: 'Hikvision, Dahua, Axis, NVRs and more' },
                { i: '✦', t: 'Describe what to watch for', d: 'Plain-English rules per camera' },
                { i: '△', t: 'Get real-time alerts', d: 'Email, SMS, or webhook when it matters' },
              ].map((p) => (
                <div
                  key={p.t}
                  style={{
                    padding: 14,
                    background: 'var(--surface3)',
                    borderRadius: 10,
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ fontSize: 16, color: 'var(--accent-bright)', marginBottom: 6 }}>{p.i}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text)', marginBottom: 3 }}>{p.t}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', lineHeight: 1.45 }}>{p.d}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div
      style={{
        flex: 1,
        overflow: 'auto',
        padding: '22px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      <PageHeader
        title="Good morning, Alex"
        subtitle={`${cams.length} cameras configured · ${online} online · ${newAlerts} new alerts`}
        actions={
          <>
            <Btn variant="ghost" size="sm">View activity</Btn>
            <Btn variant="primary" size="sm" onClick={() => onNav('cameras')}>+ Add camera</Btn>
          </>
        }
      />

      <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        <KPI label="Active cameras" value={`${online}/${cams.length}`} sub={`of ${planLimit}`} trend="" color="var(--green)" icon="◉" />
        <KPI label="Alerts today" value={newAlerts} trend={newAlerts > 0 ? 'NEW' : ''} sub="need attention" color="var(--red)" icon="△" />
        <KPI label="Cameras offline" value={offline} sub={offline > 0 ? 'check connectivity' : ''} color={offline > 0 ? 'var(--amber)' : 'var(--text3)'} icon="⌀" />
        <KPI label="Plan usage" value={`${Math.round((cams.length / planLimit) * 100)}%`} sub={`${cams.length} of ${planLimit} cams`} color="var(--blue)" icon="◆" />
      </div>

      <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        {/* Recent alerts */}
        <Card padding={18}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14 }}>Recent alerts</div>
            <Btn variant="plain" size="sm" onClick={() => onNav('alerts')}>View all →</Btn>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {recent.map((a, i) => (
              <div
                key={a.id}
                onClick={() => onNav('alerts')}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: '11px 0',
                  borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.025)')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.background = 'transparent')
                }
              >
                <div
                  style={{
                    width: 6,
                    alignSelf: 'stretch',
                    borderRadius: 99,
                    background:
                      a.severity === 'critical' || a.severity === 'high'
                        ? 'var(--red)'
                        : a.severity === 'medium'
                        ? 'var(--amber)'
                        : 'var(--blue)',
                    flexShrink: 0,
                    minHeight: 36,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{a.event}</span>
                    <SeverityBadge s={a.severity} />
                    <StatusBadge s={a.status} />
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.4 }}>{a.summary}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--text3)', marginTop: 3, fontFamily: 'var(--font-mono)' }}>
                    {a.cameraName} · {a.time} · {a.confidence}% conf
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card padding={16}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13 }}>Cameras at a glance</div>
              <Btn variant="plain" size="sm" onClick={() => onNav('cameras')}>All →</Btn>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {cams.slice(0, 4).map((c) => (
                <div key={c.id} style={{ cursor: 'pointer' }} onClick={() => onNav('cameras')}>
                  <CamThumb label={c.id.toUpperCase()} alert={c.alert} online={c.status === 'online'} />
                  <div style={{ fontSize: 11, fontWeight: 500, marginTop: 5, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.name}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'capitalize' }}>
                    {c.status}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card
            padding={16}
            style={{
              background: 'oklch(0.72 0.15 245 / 0.06)',
              border: '1px solid oklch(0.72 0.15 245 / 0.28)',
            }}
          >
            <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--blue)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
              Usage summary
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
              {cams.length} / {planLimit} cameras
            </div>
            <div style={{ height: 5, background: 'rgba(0,0,0,0.2)', borderRadius: 99, marginTop: 8, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${(cams.length / planLimit) * 100}%`,
                  height: '100%',
                  background: 'var(--blue)',
                  borderRadius: 99,
                }}
              />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 8 }}>
              {checks.toLocaleString()} AI checks · 184 alerts sent
            </div>
            <Btn variant="plain" size="sm" style={{ marginTop: 8, padding: 0 }} onClick={() => onNav('billing')}>
              Upgrade plan →
            </Btn>
          </Card>
        </div>
      </div>
    </div>
  );
}
