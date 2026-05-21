import ApertureIcon from '../ui/ApertureIcon';
import type { NavId } from '../../types';

const NAV_ITEMS: { id: NavId; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '⬡' },
  { id: 'cameras', label: 'Cameras', icon: '◉' },
  { id: 'alerts', label: 'Alerts', icon: '△' },
  { id: 'logs', label: 'AI Logs', icon: '≡' },
  { id: 'billing', label: 'Billing', icon: '$' },
  { id: 'team', label: 'Team', icon: '◌' },
  { id: 'mobile', label: 'Mobile App', icon: '▢' },
  { id: 'settings', label: 'Settings', icon: '◎' },
  { id: 'support', label: 'Support', icon: '?' },
];

interface Props {
  active: NavId;
  setActive: (id: NavId) => void;
  userName: string;
  plan: string;
  alertCount: number;
}

export default function Sidebar({ active, setActive, userName, plan, alertCount }: Props) {
  const initial = (userName || 'A')[0].toUpperCase();

  return (
    <div
      style={{
        width: 218,
        flexShrink: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(0,0,0,0.20)',
        borderRight: '1px solid var(--border)',
        padding: '16px 10px',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '4px 8px 14px',
          borderBottom: '1px solid var(--border)',
          marginBottom: 10,
        }}
      >
        <ApertureIcon size={22} glowing />
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: '-0.03em',
          }}
        >
          Aperture
        </span>
      </div>

      {/* Nav items */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          flex: 1,
          overflow: 'auto',
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 12px',
                borderRadius: 7,
                background: isActive ? 'var(--accent2)' : 'transparent',
                border: `1px solid ${isActive ? 'oklch(0.68 0.18 32 / 0.3)' : 'transparent'}`,
                color: isActive ? 'var(--accent-bright)' : 'var(--text2)',
                cursor: 'pointer',
                fontSize: 12.5,
                fontWeight: isActive ? 500 : 400,
                transition: 'all 0.15s',
                textAlign: 'left',
                width: '100%',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--text2)';
                }
              }}
            >
              <span style={{ fontSize: 13, width: 18, textAlign: 'center', lineHeight: 1, opacity: 0.85 }}>
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.id === 'alerts' && alertCount > 0 && (
                <span
                  style={{
                    minWidth: 18,
                    height: 18,
                    padding: '0 5px',
                    background: 'var(--red)',
                    borderRadius: 99,
                    fontSize: 10,
                    fontWeight: 600,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {alertCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* User footer */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          paddingTop: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: 'var(--accent2)',
            border: '1px solid oklch(0.68 0.18 32 / 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--accent-bright)',
            fontFamily: 'var(--font-display)',
            flexShrink: 0,
          }}
        >
          {initial}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--text)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {userName || 'User'}
          </div>
          <div
            style={{
              fontSize: 10,
              color: 'var(--text3)',
              fontFamily: 'var(--font-mono)',
              textTransform: 'capitalize',
            }}
          >
            {plan || 'pro'} plan
          </div>
        </div>
      </div>
    </div>
  );
}
