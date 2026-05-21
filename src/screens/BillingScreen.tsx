import Btn from '../components/ui/Btn';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import { PLAN_DEFS, DEMO_CAMERAS, DEMO_INVOICES } from '../data/demo';

interface Props {
  plan?: string;
}

export default function BillingScreen({ plan = 'pro' }: Props) {
  const current = PLAN_DEFS.find((p) => p.id === plan) || PLAN_DEFS[1];
  const used = DEMO_CAMERAS.length;
  const limit = typeof current.cameras === 'number' ? current.cameras : 50;
  const pct = (used / limit) * 100;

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
      <PageHeader title="Billing & Plan" subtitle="Manage your subscription, usage, and invoices" />

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 14 }}>
        {/* Current plan */}
        <Card padding={22} style={{ background: 'oklch(0.68 0.18 32 / 0.06)', border: '1px solid oklch(0.68 0.18 32 / 0.28)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12, gap: 14 }}>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--accent-bright)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 5 }}>Current plan</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em' }}>{current.name}</div>
              <div style={{ color: 'var(--text2)', fontSize: 13, marginTop: 4 }}>
                ${current.price}/mo · billed monthly · next charge June 1, 2026
              </div>
            </div>
            <Btn variant="primary" size="sm">Upgrade plan</Btn>
          </div>
          <div style={{ height: 1, background: 'var(--border)', margin: '14px 0' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
            {[
              { label: 'Camera limit', value: current.cameras },
              { label: 'Check interval', value: current.interval },
              { label: 'Retention', value: current.retention },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 5 }}>{item.label}</div>
                <div style={{ fontSize: 18, fontFamily: 'var(--font-display)', fontWeight: 700 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Usage */}
        <Card padding={22}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Usage this month</div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
              <span style={{ color: 'var(--text2)' }}>Cameras</span>
              <span style={{ color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{used} / {limit}</span>
            </div>
            <div style={{ height: 5, background: 'rgba(0,0,0,0.2)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: pct > 80 ? 'var(--red)' : 'var(--accent)', borderRadius: 99 }} />
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
              <span style={{ color: 'var(--text2)' }}>AI checks</span>
              <span style={{ color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>248,441 / 500,000</span>
            </div>
            <div style={{ height: 5, background: 'rgba(0,0,0,0.2)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ width: '49%', height: '100%', background: 'var(--teal)', borderRadius: 99 }} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
              <span style={{ color: 'var(--text2)' }}>Alerts sent</span>
              <span style={{ color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>184 / unlimited</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Plan comparison */}
      <Card padding={20}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Plan comparison</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          {PLAN_DEFS.map((p) => (
            <div
              key={p.id}
              style={{
                padding: 18,
                borderRadius: 12,
                background: p.id === plan ? 'oklch(0.68 0.18 32 / 0.07)' : 'var(--surface3)',
                border: `1px solid ${p.id === plan ? 'oklch(0.68 0.18 32 / 0.4)' : 'var(--border)'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                {p.id === plan && <Badge color="accent">Current</Badge>}
                {p.id !== plan && p.highlight && <Badge color="amber">Popular</Badge>}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
                {p.price ? `$${p.price}/mo` : 'Custom'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4, marginBottom: 14 }}>
                {p.cameras} cameras · {p.interval}
              </div>
              {p.id !== plan && (
                <Btn variant={p.highlight ? 'primary' : 'ghost'} size="sm" fullWidth>
                  {p.id === 'critical' ? 'Contact sales' : p.id === 'starter' ? 'Downgrade' : 'Upgrade'}
                </Btn>
              )}
              {p.id === plan && (
                <div style={{ padding: '7px', textAlign: 'center', fontSize: 12, color: 'var(--text3)' }}>
                  Current plan
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Invoices */}
      <Card padding={20}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14 }}>Invoice history</div>
          <Btn variant="ghost" size="sm">⬇ Download all</Btn>
        </div>
        <div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr 100px',
              gap: 14,
              padding: '8px 0',
              fontSize: 10,
              fontFamily: 'var(--font-mono)',
              color: 'var(--text3)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div>Invoice</div><div>Date</div><div>Amount</div><div>Status</div><div />
          </div>
          {DEMO_INVOICES.map((inv) => (
            <div
              key={inv.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr 1fr 100px',
                gap: 14,
                padding: '12px 0',
                borderBottom: '1px solid var(--border)',
                fontSize: 13,
                alignItems: 'center',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>{inv.id}</div>
              <div style={{ color: 'var(--text2)' }}>{inv.date}</div>
              <div style={{ color: 'var(--text)', fontWeight: 500 }}>{inv.amount}</div>
              <div><Badge color="green">Paid</Badge></div>
              <div><Btn variant="plain" size="sm">PDF →</Btn></div>
            </div>
          ))}
        </div>
      </Card>

      {/* Payment method */}
      <Card padding={20}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Payment method</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, background: 'var(--surface3)', borderRadius: 10, border: '1px solid var(--border)' }}>
          <div style={{ width: 44, height: 30, borderRadius: 5, background: 'linear-gradient(135deg,#3a3a4a 0%,#1a1a25 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 9, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>VISA</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>•••• •••• •••• 4242</div>
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>Expires 09/27</div>
          </div>
          <Btn variant="ghost" size="sm">Update</Btn>
        </div>
      </Card>

      {/* Danger zone */}
      <Card padding={20} style={{ border: '1px solid oklch(0.65 0.22 18 / 0.3)', background: 'oklch(0.65 0.22 18 / 0.04)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 6, color: 'var(--red)' }}>Danger zone</div>
        <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12 }}>
          Cancelling your subscription will pause all monitoring at the end of the current billing period.
        </p>
        <Btn variant="ghost" size="sm" style={{ color: 'var(--red)', borderColor: 'oklch(0.65 0.22 18 / 0.4)' }}>
          Cancel subscription
        </Btn>
      </Card>
    </div>
  );
}
