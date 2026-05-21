import { useState } from 'react';
import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import PageHeader from '../components/ui/PageHeader';
import Tabs from '../components/ui/Tabs';
import { Input, Select, Toggle } from '../components/ui/Input';
import { BIZ_TYPES, COUNTRIES } from '../data/demo';

export default function SettingsScreen() {
  const [tab, setTab] = useState('org');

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
      <PageHeader title="Settings" subtitle="Organization, notifications, security, and data retention" />

      <Tabs
        tabs={[
          { id: 'org', label: 'Organization' },
          { id: 'notify', label: 'Notifications' },
          { id: 'security', label: 'Security' },
          { id: 'data', label: 'Data retention' },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === 'org' && (
        <Card padding={22} style={{ maxWidth: 680 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Organization profile</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Input label="Organization name" value="Acme Healthcare Pvt. Ltd." onChange={() => {}} />
            <Select label="Business type" value="Hospital / Healthcare" onChange={() => {}} options={BIZ_TYPES} />
            <Select label="Country" value="India" onChange={() => {}} options={COUNTRIES} />
            <Input label="State / Region" optional value="Karnataka" onChange={() => {}} />
            <div style={{ marginTop: 6 }}><Btn variant="primary" size="sm">Save changes</Btn></div>
          </div>
        </Card>
      )}

      {tab === 'notify' && (
        <Card padding={22} style={{ maxWidth: 680 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Notification channels</div>
          <Toggle label="Email alerts" hint="alex@acme.com" value={true} onChange={() => {}} />
          <Toggle label="Mobile push alerts" hint="3 paired devices" value={true} onChange={() => {}} />
          <Toggle label="SMS alerts" hint="Coming soon" value={false} onChange={() => {}} />
          <Toggle label="WhatsApp alerts" hint="Coming soon" value={false} onChange={() => {}} />
        </Card>
      )}

      {tab === 'security' && (
        <Card padding={22} style={{ maxWidth: 680 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Security settings</div>
          <p style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 14 }}>
            Camera credentials are encrypted at rest. Once saved, RTSP passwords cannot be viewed again — only replaced.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              'Change password',
              'Enable two-factor authentication',
              'View active sessions (3 devices)',
            ].map((item) => (
              <Btn key={item} variant="ghost" size="sm" style={{ justifyContent: 'space-between' }}>
                {item}<span style={{ color: 'var(--text3)' }}>→</span>
              </Btn>
            ))}
          </div>
        </Card>
      )}

      {tab === 'data' && (
        <Card padding={22} style={{ maxWidth: 680 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Data retention</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Select label="AI logs retention" value="30 days" onChange={() => {}} options={['7 days', '30 days', '90 days', '1 year']} />
            <Select label="Snapshot retention" value="90 days" onChange={() => {}} options={['30 days', '90 days', '1 year', 'Forever']} />
            <Toggle label="Save thumbnails for alerts" hint="Used in alert detail view" value={true} onChange={() => {}} />
            <div style={{ height: 1, background: 'var(--border)', margin: '6px 0' }} />
            <div style={{ display: 'flex', gap: 10 }}>
              <Btn variant="ghost" size="sm">Export all data</Btn>
              <Btn variant="ghost" size="sm" style={{ color: 'var(--red)' }}>Delete account</Btn>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
