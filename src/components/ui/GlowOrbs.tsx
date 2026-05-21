export default function GlowOrbs() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      <div
        className="animate-orb"
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-5%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background:
            'radial-gradient(circle,oklch(0.68 0.18 32 / 0.06) 0%,transparent 70%)',
        }}
      />
      <div
        className="animate-orb-rev"
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background:
            'radial-gradient(circle,oklch(0.72 0.13 195 / 0.04) 0%,transparent 70%)',
        }}
      />
    </div>
  );
}
