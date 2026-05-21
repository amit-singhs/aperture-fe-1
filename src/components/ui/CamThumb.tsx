interface Props {
  label: string;
  alert?: boolean;
  online?: boolean;
  big?: boolean;
}

export default function CamThumb({ label, alert = false, online = true, big = false }: Props) {
  const tone = alert
    ? 'linear-gradient(135deg,oklch(0.20 0.07 280) 0%,oklch(0.14 0.05 20) 100%)'
    : 'linear-gradient(135deg,oklch(0.17 0.05 250) 0%,oklch(0.10 0.04 250) 100%)';

  const gridSize = big ? '40px 40px' : '24px 24px';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: big ? '16/9' : '16/10',
        borderRadius: 8,
        overflow: 'hidden',
        background: tone,
        border: `1px solid ${alert ? 'oklch(0.65 0.22 18 / 0.55)' : 'var(--border)'}`,
        boxShadow: alert ? '0 0 18px oklch(0.65 0.22 18 / 0.18) inset' : 'none',
      }}
    >
      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.012) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.012) 1px,transparent 1px)',
          backgroundSize: `${gridSize}`,
        }}
      />
      {/* Floor/surface */}
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '12%',
          right: '12%',
          height: '30%',
          background: 'rgba(20,30,55,0.55)',
          borderRadius: 3,
        }}
      />
      {/* Person silhouette 1 */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '28%',
          width: '15%',
          height: '32%',
          background: 'rgba(255,255,255,0.07)',
          borderRadius: 2,
        }}
      />
      {/* Person silhouette 2 */}
      <div
        style={{
          position: 'absolute',
          top: '34%',
          right: '24%',
          width: '12%',
          height: '28%',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 2,
        }}
      />
      {/* Alert bounding box */}
      {alert && (
        <div
          style={{
            position: 'absolute',
            top: '22%',
            right: '18%',
            width: '18%',
            height: '40%',
            border: '2px solid var(--red)',
            borderRadius: 3,
          }}
          className="animate-pulse-soft"
        >
          <div
            style={{
              position: 'absolute',
              top: -18,
              left: -2,
              fontSize: 9,
              color: 'var(--red)',
              fontFamily: 'var(--font-mono)',
              background: 'rgba(0,0,0,0.5)',
              padding: '1px 5px',
              borderRadius: 3,
              whiteSpace: 'nowrap',
            }}
          >
            ANOMALY
          </div>
        </div>
      )}
      {/* Offline overlay */}
      {!online && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: big ? 15 : 10,
            fontFamily: 'var(--font-mono)',
            color: 'var(--text3)',
            letterSpacing: '0.08em',
          }}
        >
          OFFLINE
        </div>
      )}
      {/* Status dot + label */}
      <div
        style={{
          position: 'absolute',
          top: 6,
          left: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 5,
        }}
      >
        <div
          style={{
            width: 5,
            height: 5,
            borderRadius: '50%',
            background: online ? 'var(--green)' : 'var(--red)',
            boxShadow: online ? '0 0 6px var(--green)' : 'none',
          }}
        />
        <span
          style={{
            fontSize: 9,
            fontFamily: 'var(--font-mono)',
            color: 'rgba(255,255,255,0.65)',
            letterSpacing: '0.05em',
          }}
        >
          {label}
        </span>
      </div>
      {/* REC indicator (big mode only) */}
      {online && big && (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 10,
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            color: 'rgba(255,80,80,0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          ● REC
        </div>
      )}
      {/* Timestamp (big mode only) */}
      {online && big && (
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: 10,
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            color: 'rgba(255,255,255,0.45)',
          }}
        >
          {new Date().toLocaleTimeString('en-US', { hour12: false })} · 1080p · 25fps
        </div>
      )}
    </div>
  );
}
