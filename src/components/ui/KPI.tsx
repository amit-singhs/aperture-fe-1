import Card from './Card';

interface Props {
  label: string;
  value: React.ReactNode;
  sub?: string;
  trend?: string;
  color?: string;
  icon?: string;
}

export default function KPI({ label, value, sub, trend, color = 'var(--text)', icon }: Props) {
  return (
    <Card padding={18} hover>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div
          style={{
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            color: 'var(--text3)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
        {icon && (
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              color,
            }}
          >
            {icon}
          </div>
        )}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          color: 'var(--text)',
        }}
      >
        {value}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, fontSize: 11 }}>
        {trend && (
          <span style={{ color, fontFamily: 'var(--font-mono)' }}>{trend}</span>
        )}
        {sub && <span style={{ color: 'var(--text3)' }}>{sub}</span>}
      </div>
    </Card>
  );
}
