import { useState } from 'react';
import Btn from '../components/ui/Btn';
import PageHeader from '../components/ui/PageHeader';
import Tabs from '../components/ui/Tabs';
import EmptyState from '../components/ui/EmptyState';
import AlertRow from './AlertRow';
import { DEMO_ALERTS } from '../data/demo';

interface Props {
  onOpen: (alertId: string) => void;
}

export default function AlertsScreen({ onOpen }: Props) {
  const [tab, setTab] = useState('all');
  const filtered = DEMO_ALERTS.filter((a) => tab === 'all' || a.status === tab);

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
        title="Alerts"
        subtitle={`${DEMO_ALERTS.length} total · ${DEMO_ALERTS.filter((a) => a.status === 'new').length} new`}
        actions={<Btn variant="ghost" size="sm">⚙ Notification rules</Btn>}
      />
      <Tabs
        tabs={[
          { id: 'all', label: 'All', count: DEMO_ALERTS.length },
          { id: 'new', label: 'New', count: DEMO_ALERTS.filter((a) => a.status === 'new').length },
          { id: 'acknowledged', label: 'Acknowledged', count: DEMO_ALERTS.filter((a) => a.status === 'acknowledged').length },
          { id: 'escalated', label: 'Escalated', count: DEMO_ALERTS.filter((a) => a.status === 'escalated').length },
          { id: 'dismissed', label: 'Dismissed', count: DEMO_ALERTS.filter((a) => a.status === 'dismissed').length },
        ]}
        active={tab}
        onChange={setTab}
      />
      {filtered.length === 0 ? (
        <EmptyState icon="△" title="No alerts" sub="You're all caught up." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((a) => (
            <AlertRow key={a.id} a={a} onClick={() => onOpen(a.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
