interface Props {
  size?: number;
  glowing?: boolean;
}

export default function ApertureIcon({ size = 32, glowing = false }: Props) {
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      style={glowing ? { filter: 'drop-shadow(0 0 8px oklch(0.68 0.18 32 / 0.7))' } : undefined}
    >
      <circle cx="16" cy="16" r="14" stroke="oklch(0.68 0.18 32)" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="8" stroke="oklch(0.68 0.18 32)" strokeWidth="1" strokeOpacity="0.5" />
      <circle cx="16" cy="16" r="3" fill="oklch(0.68 0.18 32)" />
      {angles.map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={16 + 9 * Math.cos(r)}
            y1={16 + 9 * Math.sin(r)}
            x2={16 + 13 * Math.cos(r)}
            y2={16 + 13 * Math.sin(r)}
            stroke="oklch(0.68 0.18 32)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}
