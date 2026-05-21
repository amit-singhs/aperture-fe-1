import Btn from './Btn';

interface Props {
  icon?: string;
  title: string;
  sub?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon = '◎', title, sub, action }: Props) {
  return (
    <div
      style={{
        padding: '56px 24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        border: '1px dashed var(--border2)',
        borderRadius: 14,
        background: 'rgba(0,0,0,0.08)',
      }}
    >
      <div style={{ fontSize: 36, opacity: 0.25 }}>{icon}</div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: 15,
        }}
      >
        {title}
      </div>
      {sub && (
        <div
          style={{
            fontSize: 13,
            color: 'var(--text3)',
            maxWidth: 380,
            lineHeight: 1.5,
          }}
        >
          {sub}
        </div>
      )}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}

export { Btn };
