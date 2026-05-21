import GlowOrbs from '../ui/GlowOrbs';
import ApertureIcon from '../ui/ApertureIcon';

interface Props {
  children: React.ReactNode;
  side?: React.ReactNode;
}

export default function AuthShell({ children, side }: Props) {
  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '24px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <GlowOrbs />

      {/* Logo */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 32,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          zIndex: 2,
        }}
      >
        <ApertureIcon size={26} glowing />
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 17,
            letterSpacing: '-0.03em',
          }}
        >
          Aperture
        </span>
      </div>

      {/* Content */}
      <div
        className="fade-up"
        style={{
          width: '100%',
          maxWidth: side ? 880 : 420,
          position: 'relative',
          zIndex: 1,
          display: side ? 'grid' : 'block',
          gridTemplateColumns: side ? '1fr 1fr' : 'auto',
          gap: 32,
          alignItems: 'center',
        }}
      >
        {side}
        <div
          style={{
            background: 'linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))',
            border: '1px solid var(--border2)',
            borderRadius: 18,
            padding: 32,
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
