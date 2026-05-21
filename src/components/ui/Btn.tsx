import { useState } from 'react';
import type { BtnVariant, BtnSize } from '../../types';

interface Props {
  children: React.ReactNode;
  variant?: BtnVariant;
  onClick?: () => void;
  style?: React.CSSProperties;
  disabled?: boolean;
  size?: BtnSize;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function Btn({
  children,
  variant = 'primary',
  onClick,
  style,
  disabled = false,
  size = 'md',
  fullWidth = false,
  type = 'button',
}: Props) {
  const [hov, setHov] = useState(false);

  const padding =
    size === 'sm' ? '8px 14px' : size === 'lg' ? '13px 28px' : '10px 18px';
  const fontSize = size === 'sm' ? 12.5 : size === 'lg' ? 14 : 13;

  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    padding,
    fontSize,
    fontWeight: 500,
    borderRadius: 8,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s ease',
    border: 'none',
    outline: 'none',
    opacity: disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
  };

  const variants: Record<BtnVariant, React.CSSProperties> = {
    primary: {
      background: hov ? 'oklch(0.74 0.2 32)' : 'var(--accent)',
      color: '#fff',
      boxShadow: hov ? '0 0 18px oklch(0.68 0.18 32 / 0.35)' : 'none',
    },
    ghost: {
      background: hov ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.05)',
      color: 'var(--text)',
      border: '1px solid var(--border2)',
    },
    outline: {
      background: 'transparent',
      color: hov ? 'var(--accent-bright)' : 'var(--accent)',
      border: '1px solid oklch(0.68 0.18 32 / 0.45)',
    },
    danger: {
      background: hov ? 'oklch(0.68 0.22 18)' : 'oklch(0.62 0.22 18)',
      color: '#fff',
    },
    plain: {
      background: 'transparent',
      color: hov ? 'var(--accent-bright)' : 'var(--accent)',
      padding: '4px 6px',
    },
    subtle: {
      background: 'transparent',
      color: hov ? 'var(--text)' : 'var(--text2)',
      padding: size === 'sm' ? '6px 10px' : '8px 12px',
    },
  };

  return (
    <button
      type={type}
      style={{ ...base, ...variants[variant], ...style }}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {children}
    </button>
  );
}
