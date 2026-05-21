import { useState } from 'react';
import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import { Input, Select } from '../components/ui/Input';
import { DEMO_TEAM } from '../data/demo';

export default function TeamScreen() {
  const [inv, setInv] = useState({ email: '', role: 'Operator', scope: 'All cameras' });

  const roleColor: Record<string, 'accent' | 'blue' | 'green' | 'muted'> = {
    Owner: 'accent',
    Admin: 'blue',
    Operator: 'green',
    Viewer: 'muted',
  };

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
        title="Team Members"
        subtitle={`${DEMO_TEAM.length} members · Owner, Admin, Operator, Viewer roles`}
        actions={<Btn variant="primary" size="sm">+ Invite member</Btn>}
      />

      {/* Invite */}
      <Card padding={20}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, marginBottom: 12 }}>Invite member</div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 10, alignItems: 'flex-end' }}>
          <Input
            label="Email address"
            placeholder="teammate@company.com"
            value={inv.email}
            onChange={(e) => setInv({ ...inv, email: e.target.value })}
          />
          <Select
            label="Role"
            value={inv.role}
            onChange={(e) => setInv({ ...inv, role: e.target.value })}
            options={['Owner', 'Admin', 'Operator', 'Viewer']}
          />
          <Select
            label="Camera scope"
            value={inv.scope}
            onChange={(e) => setInv({ ...inv, scope: e.target.value })}
            options={['All cameras', 'Selected cameras']}
          />
          <Btn variant="primary">Send invite</Btn>
        </div>
      </Card>

      {/* Members table */}
      <Card padding={0}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1fr 80px',
            gap: 14,
            padding: '12px 18px',
            borderBottom: '1px solid var(--border)',
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            color: 'var(--text3)',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
          }}
        >
          <div>Member</div><div>Role</div><div>Camera scope</div><div>Last active</div><div />
        </div>
        {DEMO_TEAM.map((m, i) => (
          <div
            key={m.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr 1fr 1fr 80px',
              gap: 14,
              padding: '14px 18px',
              borderBottom: i < DEMO_TEAM.length - 1 ? '1px solid var(--border)' : 'none',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'var(--surface2)',
                  border: '1px solid var(--border2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: 'var(--font-display)',
                  color: 'var(--text)',
                  flexShrink: 0,
                }}
              >
                {m.name[0]}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {m.name} {m.status === 'pending' && <Badge color="amber">pending</Badge>}
                </div>
                <div style={{ fontSize: 10.5, color: 'var(--text3)', fontFamily: 'var(--font-mono)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.email}</div>
              </div>
            </div>
            <div><Badge color={roleColor[m.role] ?? 'muted'}>{m.role}</Badge></div>
            <div style={{ fontSize: 11.5, color: 'var(--text2)' }}>{m.scope}</div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)' }}>{m.lastActive}</div>
            <div><Btn variant="plain" size="sm">⋯</Btn></div>
          </div>
        ))}
      </Card>

      {/* Role permissions */}
      <Card padding={20}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Role permissions</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
          {[
            { r: 'Owner', d: 'Full access including billing and account deletion' },
            { r: 'Admin', d: 'Full access except billing' },
            { r: 'Operator', d: 'Acknowledge alerts and view assigned cameras' },
            { r: 'Viewer', d: 'Read-only access to assigned cameras' },
          ].map((p) => (
            <div key={p.r} style={{ padding: 12, background: 'var(--surface3)', border: '1px solid var(--border)', borderRadius: 10 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>{p.r}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)', lineHeight: 1.5 }}>{p.d}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
