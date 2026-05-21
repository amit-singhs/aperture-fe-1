import type { BadgeColor, AlertSeverity, Alert } from '../../types';

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}

const COLOR_MAP: Record<BadgeColor, { bg: string; text: string; border: string }> = {
  accent: {
    bg: 'var(--accent2)',
    text: 'var(--accent-bright)',
    border: 'oklch(0.68 0.18 32 / 0.35)',
  },
  teal: {
    bg: 'var(--teal2)',
    text: 'var(--teal)',
    border: 'oklch(0.72 0.13 195 / 0.35)',
  },
  green: {
    bg: 'oklch(0.78 0.16 145 / 0.15)',
    text: 'var(--green)',
    border: 'oklch(0.78 0.16 145 / 0.35)',
  },
  amber: {
    bg: 'oklch(0.82 0.17 75 / 0.15)',
    text: 'var(--amber)',
    border: 'oklch(0.82 0.17 75 / 0.35)',
  },
  blue: {
    bg: 'oklch(0.72 0.15 245 / 0.15)',
    text: 'var(--blue)',
    border: 'oklch(0.72 0.15 245 / 0.35)',
  },
  red: {
    bg: 'var(--red2)',
    text: 'var(--red)',
    border: 'oklch(0.65 0.22 18 / 0.35)',
  },
  muted: {
    bg: 'rgba(255,255,255,0.06)',
    text: 'var(--text2)',
    border: 'var(--border)',
  },
};

export default function Badge({ children, color = 'accent', size = 'sm', style }: BadgeProps) {
  const c = COLOR_MAP[color];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: size === 'sm' ? '2px 8px' : '3px 10px',
        borderRadius: 99,
        fontSize: size === 'sm' ? 10 : 11,
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

const SEVERITY_COLOR: Record<AlertSeverity, BadgeColor> = {
  critical: 'red',
  high: 'red',
  medium: 'amber',
  low: 'blue',
};


export function SeverityBadge({ s }: { s: AlertSeverity }) {
  return <Badge color={SEVERITY_COLOR[s]}>{s}</Badge>;
}

export function StatusBadge({ s }: { s: Alert['status'] | string }) {
  const colorMap: Record<string, BadgeColor> = {
    online: 'green',
    offline: 'red',
    paused: 'muted',
    error: 'red',
    degraded: 'amber',
    new: 'red',
    acknowledged: 'amber',
    dismissed: 'muted',
    escalated: 'red',
    active: 'green',
    pending: 'amber',
  };
  return <Badge color={colorMap[s] ?? 'muted'}>{s}</Badge>;
}
