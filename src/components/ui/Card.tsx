import { useState } from 'react';

interface Props {
  children: React.ReactNode;
  padding?: number;
  style?: React.CSSProperties;
  hover?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Card({ children, padding = 20, style, hover = false, onClick, className }: Props) {
  const [hov, setHov] = useState(false);

  return (
    <div
      className={className}
      onClick={onClick}
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
      style={{
        padding,
        borderRadius: 14,
        background: 'var(--surface)',
        border: `1px solid ${hov ? 'var(--border2)' : 'var(--border)'}`,
        transition: 'all 0.2s',
        transform: hov ? 'translateY(-2px)' : 'none',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
