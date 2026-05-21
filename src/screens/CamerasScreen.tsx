import { useState } from 'react';
import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import PageHeader from '../components/ui/PageHeader';
import Tabs from '../components/ui/Tabs';
import CamThumb from '../components/ui/CamThumb';
import EmptyState from '../components/ui/EmptyState';
import { StatusBadge } from '../components/ui/Badge';
import { DEMO_CAMERAS } from '../data/demo';

interface Props {
  onOpen: (camId: string) => void;
  onAdd: () => void;
  hasCameras?: boolean;
}

export default function CamerasScreen({ onOpen, onAdd }: Props) {
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');

  const filtered = DEMO_CAMERAS.filter(
    (c) =>
      (tab === 'all' || c.status === tab) &&
      (!q ||
        c.name.toLowerCase().includes(q.toLowerCase()) ||
        c.location.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div
      style={{
        flex: 1,
        overflow: 'auto',
        padding: '22px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <PageHeader
        title="Cameras"
        subtitle={`${DEMO_CAMERAS.length} configured · ${DEMO_CAMERAS.filter((c) => c.status === 'online').length} online`}
        actions={
          <>
            <Btn variant="ghost" size="sm">⬇ Export</Btn>
            <Btn variant="primary" size="sm" onClick={onAdd}>+ Add camera</Btn>
          </>
        }
      />

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
          <input
            placeholder="Search cameras…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 14px 9px 34px',
              background: 'var(--surface3)',
              border: '1px solid var(--border2)',
              borderRadius: 8,
              color: 'var(--text)',
              fontSize: 12.5,
            }}
          />
          <span
            style={{
              position: 'absolute',
              left: 11,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text3)',
              fontSize: 13,
            }}
          >
            🔍
          </span>
        </div>
        <Tabs
          tabs={[
            { id: 'all', label: 'All', count: DEMO_CAMERAS.length },
            { id: 'online', label: 'Online', count: DEMO_CAMERAS.filter((c) => c.status === 'online').length },
            { id: 'offline', label: 'Offline', count: DEMO_CAMERAS.filter((c) => c.status === 'offline').length },
            { id: 'paused', label: 'Paused', count: DEMO_CAMERAS.filter((c) => c.status === 'paused').length },
          ]}
          active={tab}
          onChange={setTab}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="◉" title="No cameras match" sub="Try adjusting filters or search query." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
          {filtered.map((c) => (
            <Card
              key={c.id}
              padding={0}
              hover
              onClick={() => onOpen(c.id)}
              style={{ cursor: 'pointer', overflow: 'hidden' }}
            >
              <CamThumb label={c.id.toUpperCase()} alert={c.alert} online={c.status === 'online'} />
              <div style={{ padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{c.name}</div>
                  <StatusBadge s={c.status} />
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text3)', marginBottom: 10 }}>{c.location}</div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 10.5,
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: 6,
                  }}
                >
                  <span>Every {c.interval}</span>
                  <span>Last alert {c.lastAlert}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
