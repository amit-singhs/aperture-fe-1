interface Point {
  i: string;
  t: string;
  d: string;
}

interface Props {
  title: string;
  sub: string;
  points: Point[];
}

export default function AuthSide({ title, sub, points }: Props) {
  return (
    <div>
      <div
        style={{
          fontSize: 11,
          fontFamily: 'var(--font-mono)',
          color: 'var(--accent-bright)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: 10,
        }}
      >
        AI CCTV Monitoring
      </div>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: '-0.025em',
          lineHeight: 1.1,
        }}
      >
        {title}
      </h1>
      <p
        style={{
          color: 'var(--text2)',
          fontSize: 14,
          marginTop: 14,
          lineHeight: 1.6,
          maxWidth: 380,
        }}
      >
        {sub}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
        {points.map((p) => (
          <div key={p.t} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: 'var(--accent2)',
                border: '1px solid oklch(0.68 0.18 32 / 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                color: 'var(--accent-bright)',
                flexShrink: 0,
              }}
            >
              {p.i}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{p.t}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2, lineHeight: 1.5 }}>
                {p.d}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
