import { useState } from 'react';
import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { DEMO_LOGS, DEMO_CAMERAS } from '../data/demo';

export default function LogsScreen() {
  const [filter, setFilter] = useState({ cam: 'all', event: 'all', q: '' });

  const filtered = DEMO_LOGS.filter(
    (l) =>
      (filter.cam === 'all' || l.cameraName === filter.cam) &&
      (filter.event === 'all' ||
        (filter.event === 'alerts' ? !!l.event : !l.event)) &&
      (filter.q === '' || l.desc.toLowerCase().includes(filter.q.toLowerCase()))
  );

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
      <PageHeader
        title="AI Logs"
        subtitle={`Periodic interpretations generated from your cameras · ${DEMO_LOGS.length} entries shown`}
        actions={<Btn variant="ghost" size="sm">⬇ Export CSV</Btn>}
      />

      <Card padding={14}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 10 }}>
          <input
            placeholder="Search descriptions…"
            value={filter.q}
            onChange={(e) => setFilter({ ...filter, q: e.target.value })}
            style={{
              padding: '8px 12px',
              background: 'var(--surface3)',
              border: '1px solid var(--border2)',
              borderRadius: 8,
              color: 'var(--text)',
              fontSize: 12,
            }}
          />
          <select
            value={filter.cam}
            onChange={(e) => setFilter({ ...filter, cam: e.target.value })}
            style={{
              padding: '8px 12px',
              background: 'var(--surface3)',
              border: '1px solid var(--border2)',
              borderRadius: 8,
              color: 'var(--text)',
              fontSize: 12,
              appearance: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="all" style={{ background: '#18255c' }}>All cameras</option>
            {DEMO_CAMERAS.map((c) => (
              <option key={c.id} value={c.name} style={{ background: '#18255c' }}>{c.name}</option>
            ))}
          </select>
          <select
            value={filter.event}
            onChange={(e) => setFilter({ ...filter, event: e.target.value })}
            style={{
              padding: '8px 12px',
              background: 'var(--surface3)',
              border: '1px solid var(--border2)',
              borderRadius: 8,
              color: 'var(--text)',
              fontSize: 12,
              appearance: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="all" style={{ background: '#18255c' }}>All events</option>
            <option value="alerts" style={{ background: '#18255c' }}>Events / alerts only</option>
            <option value="normal" style={{ background: '#18255c' }}>Normal observations</option>
          </select>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState icon="≡" title="No AI logs yet" sub="Add and activate a camera to begin monitoring." />
      ) : (
        <Card padding={0}>
          {/* Header row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '90px 1.2fr 2fr 130px 100px',
              gap: 14,
              padding: '10px 18px',
              borderBottom: '1px solid var(--border)',
              fontSize: 10,
              fontFamily: 'var(--font-mono)',
              color: 'var(--text3)',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
            }}
          >
            <div>Time</div>
            <div>Camera</div>
            <div>Description</div>
            <div>Event</div>
            <div>Confidence</div>
          </div>
          {filtered.map((l, i) => (
            <div
              key={l.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '90px 1.2fr 2fr 130px 100px',
                gap: 14,
                padding: '12px 18px',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                alignItems: 'center',
              }}
            >
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)' }}>{l.time}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text)' }}>{l.cameraName}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.4 }}>{l.desc}</div>
              <div>
                {l.event ? (
                  <Badge color="amber">{l.event}</Badge>
                ) : (
                  <span style={{ fontSize: 11, color: 'var(--text3)' }}>—</span>
                )}
              </div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: l.confidence > 90 ? 'var(--teal)' : 'var(--text2)' }}>
                {l.confidence}% · {l.latency}
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
