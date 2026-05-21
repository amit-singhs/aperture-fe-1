import { useState } from 'react';
import AuthShell from './AuthShell';
import AuthSide from './AuthSide';
import { Input } from '../ui/Input';
import Btn from '../ui/Btn';

interface Props {
  onLogin: (data: { email: string }) => void;
  onGotoRegister: () => void;
}

export default function LoginScreen({ onLogin, onGotoRegister }: Props) {
  const [email, setEmail] = useState('alex@acme.com');
  const [pwd, setPwd] = useState('demo-password');
  const [err, setErr] = useState('');

  const submit = () => {
    if (!email || !pwd) {
      setErr('Email and password required.');
      return;
    }
    setErr('');
    onLogin({ email });
  };

  return (
    <AuthShell
      side={
        <AuthSide
          title="Welcome back"
          sub="Sign in to access your camera monitoring dashboard, live alerts, and AI logs."
          points={[
            { i: '◉', t: 'Live camera health', d: 'See every stream at a glance' },
            { i: '△', t: 'Real-time alerts', d: 'Get notified when something matters' },
            { i: '≡', t: 'Full AI log history', d: 'Every observation, searchable' },
          ]}
        />
      }
    >
      <div
        style={{
          fontSize: 11,
          fontFamily: 'var(--font-mono)',
          color: 'var(--accent)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: 6,
        }}
      >
        Sign in
      </div>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: '-0.02em',
          marginBottom: 20,
        }}
      >
        Log in to your account
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />
        {err && (
          <div
            style={{
              padding: '9px 12px',
              borderRadius: 8,
              background: 'var(--red2)',
              border: '1px solid oklch(0.65 0.22 18 / 0.35)',
              fontSize: 12,
              color: 'var(--red)',
            }}
          >
            {err}
          </div>
        )}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 4,
          }}
        >
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              fontSize: 12,
              color: 'var(--text2)',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              defaultChecked
              style={{ accentColor: 'var(--accent)' }}
            />
            Remember me
          </label>
          <span style={{ fontSize: 12, color: 'var(--accent)', cursor: 'pointer' }}>
            Forgot password?
          </span>
        </div>
        <Btn variant="primary" size="lg" fullWidth onClick={submit}>
          Log in →
        </Btn>
        <Btn variant="ghost" fullWidth>
          <span style={{ fontSize: 13 }}>Continue with Google</span>
        </Btn>
      </div>

      <div style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: 'var(--text3)' }}>
        New here?{' '}
        <span
          onClick={onGotoRegister}
          style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 500 }}
        >
          Create account →
        </span>
      </div>
    </AuthShell>
  );
}
