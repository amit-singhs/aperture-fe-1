import Btn from '../components/ui/Btn';
import { SeverityBadge, StatusBadge } from '../components/ui/Badge';
import type { Alert } from '../types';

interface Props {
  a: Alert;
  onClick: () => void;
}

export default function AlertRow({ a, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 14,
        padding: '14px 16px',
        borderRadius: 10,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        cursor: 'pointer',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border2)';
        (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.04)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLDivElement).style.background = 'var(--surface)';
      }}
    >
      <div
        style={{
          width: 5,
          alignSelf: 'stretch',
          borderRadius: 99,
          background:
            a.severity === 'critical' || a.severity === 'high'
              ? 'var(--red)'
              : a.severity === 'medium'
              ? 'var(--amber)'
              : 'var(--blue)',
          flexShrink: 0,
          minHeight: 48,
        }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 500 }}>{a.event}</span>
          <SeverityBadge s={a.severity} />
          <StatusBadge s={a.status} />
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.5 }}>{a.summary}</div>
        <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 5, fontFamily: 'var(--font-mono)' }}>
          {a.cameraName} · {a.time} · {a.confidence}% confidence
        </div>
      </div>
      <Btn variant="ghost" size="sm">Open →</Btn>
    </div>
  );
}
