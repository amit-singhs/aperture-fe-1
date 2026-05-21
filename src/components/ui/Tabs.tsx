interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface Props {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  style?: React.CSSProperties;
}

export default function Tabs({ tabs, active, onChange, style }: Props) {
  return (
    <div
      style={{
        display: 'inline-flex',
        gap: 2,
        padding: 3,
        background: 'var(--surface3)',
        borderRadius: 9,
        border: '1px solid var(--border)',
        ...style,
      }}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            padding: '6px 14px',
            borderRadius: 6,
            border: 'none',
            background: active === t.id ? 'rgba(255,255,255,0.10)' : 'transparent',
            color: active === t.id ? 'var(--text)' : 'var(--text2)',
            fontSize: 12,
            fontWeight: active === t.id ? 500 : 400,
            cursor: 'pointer',
            transition: 'all 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          {t.label}
          {t.count != null && (
            <span style={{ fontSize: 10, opacity: 0.7, fontFamily: 'var(--font-mono)' }}>
              {t.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
