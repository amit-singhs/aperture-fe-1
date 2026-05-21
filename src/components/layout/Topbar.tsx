import { useState } from 'react';
import Badge from '../ui/Badge';

interface Props {
  orgName: string;
  alertCount: number;
  onLogout: () => void;
}

export default function Topbar({ orgName, alertCount, onLogout }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      style={{
        height: 56,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(0,0,0,0.12)',
        position: 'relative',
        zIndex: 2,
        gap: 16,
      }}
    >
      {/* Org switcher */}
      <button
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 10px',
          borderRadius: 7,
          background: 'var(--surface)',
          border: '1px solid var(--border2)',
          color: 'var(--text)',
          fontSize: 12.5,
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 4,
            background: 'oklch(0.68 0.18 32 / 0.2)',
            border: '1px solid oklch(0.68 0.18 32 / 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 9,
            color: 'var(--accent-bright)',
            fontWeight: 600,
          }}
        >
          A
        </div>
        <span style={{ fontWeight: 500 }}>{orgName || 'Acme Healthcare'}</span>
        <span style={{ color: 'var(--text3)', fontSize: 10 }}>▾</span>
      </button>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 380, position: 'relative' }}>
        <input
          placeholder="Search cameras, alerts, logs…"
          style={{
            width: '100%',
            padding: '8px 14px 8px 34px',
            background: 'var(--surface3)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            color: 'var(--text)',
            fontSize: 12.5,
            fontFamily: 'var(--font-body)',
          }}
        />
        <span
          style={{
            position: 'absolute',
            left: 11,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text3)',
            fontSize: 13,
            pointerEvents: 'none',
          }}
        >
          🔍
        </span>
      </div>

      {/* Right actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Badge color="accent">Pro Plan</Badge>

        {/* Notifications bell */}
        <button
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            cursor: 'pointer',
            position: 'relative',
            fontSize: 14,
          }}
        >
          🔔
          {alertCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 5,
                right: 5,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--red)',
                border: '2px solid var(--bg)',
              }}
            />
          )}
        </button>

        {/* Avatar + dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: 'var(--accent2)',
              border: '1px solid oklch(0.68 0.18 32 / 0.4)',
              color: 'var(--accent-bright)',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 600,
              fontFamily: 'var(--font-display)',
            }}
          >
            A
          </button>
          {menuOpen && (
            <div
              onMouseLeave={() => setMenuOpen(false)}
              style={{
                position: 'absolute',
                top: 42,
                right: 0,
                minWidth: 200,
                background: 'rgba(13,22,60,0.96)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--border2)',
                borderRadius: 10,
                padding: 6,
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                zIndex: 99,
              }}
            >
              <div
                style={{
                  padding: '8px 10px',
                  borderBottom: '1px solid var(--border)',
                  marginBottom: 4,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>Alex Chen</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
                  alex@acme.com
                </div>
              </div>
              {['Account settings', 'Switch organization'].map((item) => (
                <button
                  key={item}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '8px 10px',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text2)',
                    fontSize: 12,
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderRadius: 6,
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background = 'var(--surface)')
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background = 'transparent')
                  }
                >
                  {item}
                </button>
              ))}
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
              <button
                onClick={onLogout}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '8px 10px',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--red)',
                  fontSize: 12,
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderRadius: 6,
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background = 'var(--red2)')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background = 'transparent')
                }
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
