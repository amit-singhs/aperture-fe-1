import { useState } from 'react';
import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import { Input, Select, Textarea } from '../components/ui/Input';
import PulsingDot from '../components/ui/PulsingDot';
import { DEMO_CAMERAS } from '../data/demo';

export default function SupportScreen() {
  const [form, setForm] = useState({ subject: '', cam: '', message: '' });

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
      <PageHeader title="Support" subtitle="Get help with Aperture" />

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <input
          placeholder="Search help articles…"
          style={{
            width: '100%',
            maxWidth: 560,
            padding: '11px 16px 11px 40px',
            background: 'var(--surface3)',
            border: '1px solid var(--border2)',
            borderRadius: 10,
            color: 'var(--text)',
            fontSize: 13,
          }}
        />
        <span
          style={{
            position: 'absolute',
            left: 13,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text3)',
            fontSize: 14,
          }}
        >
          🔍
        </span>
      </div>

      {/* Support channels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
        {[
          { i: '📚', n: 'Documentation', d: 'Guides, tutorials, and reference docs' },
          { i: '💬', n: 'Live chat', d: 'Mon–Fri, 9am–6pm IST', badge: 'Online' },
          { i: '🎟', n: 'Submit a ticket', d: 'Email response within 24h' },
        ].map((c) => (
          <Card key={c.n} padding={20} hover>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{c.i}</div>
            <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 4, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
              {c.n} {c.badge && <Badge color="green">{c.badge}</Badge>}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text3)', lineHeight: 1.5, marginBottom: 12 }}>{c.d}</div>
            <Btn variant="ghost" size="sm" fullWidth>Open →</Btn>
          </Card>
        ))}
      </div>

      {/* Contact form */}
      <Card padding={22}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Contact support</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 680 }}>
          <Input
            label="Subject"
            placeholder="Camera not connecting via RTSP"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <Select
            label="Related camera"
            optional
            value={form.cam}
            onChange={(e) => setForm({ ...form, cam: e.target.value })}
            options={[{ value: '', label: 'None / general' }, ...DEMO_CAMERAS.map((c) => c.name)]}
          />
          <Textarea
            label="Message"
            rows={4}
            placeholder="Describe the issue you're seeing…"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <div><Btn variant="ghost" size="sm">📎 Attach screenshot</Btn></div>
          <div style={{ marginTop: 4 }}><Btn variant="primary">Submit request</Btn></div>
        </div>
      </Card>

      {/* FAQ */}
      <Card padding={22}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Common questions</div>
        <div>
          {[
            "Why isn't my RTSP camera connecting?",
            'Can I use a private LAN-only camera?',
            'How accurate is the AI?',
            'How do I tune what triggers alerts?',
            'How does usage billing work?',
            'Can I export AI logs to my SIEM?',
          ].map((q, i) => (
            <div
              key={q}
              style={{
                padding: '13px 0',
                borderBottom: i < 5 ? '1px solid var(--border)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 13, color: 'var(--text)' }}>{q}</div>
              <span style={{ color: 'var(--text3)' }}>→</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Status */}
      <Card padding={18}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PulsingDot color="var(--green)" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>All systems operational</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>Last incident: 14 days ago</div>
          </div>
          <Btn variant="plain" size="sm">Status page →</Btn>
        </div>
      </Card>
    </div>
  );
}
