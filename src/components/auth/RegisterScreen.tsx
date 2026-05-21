import { useState } from 'react';
import AuthShell from './AuthShell';
import AuthSide from './AuthSide';
import { Input, Select } from '../ui/Input';
import Btn from '../ui/Btn';
import { COUNTRIES } from '../../data/demo';

interface RegisterData {
  name: string;
  email: string;
  org: string;
  country: string;
  pwd: string;
  confirm: string;
  terms: boolean;
}

interface Props {
  onRegister: (data: RegisterData) => void;
  onGotoLogin: () => void;
}

export default function RegisterScreen({ onRegister, onGotoLogin }: Props) {
  const [data, setData] = useState<RegisterData>({
    name: '',
    email: '',
    org: '',
    country: 'India',
    pwd: '',
    confirm: '',
    terms: false,
  });
  const [err, setErr] = useState('');

  const submit = () => {
    if (!data.name || !data.email || !data.pwd) {
      setErr('Please complete name, email, and password.');
      return;
    }
    if (data.pwd !== data.confirm) {
      setErr('Passwords do not match.');
      return;
    }
    if (!data.terms) {
      setErr('Please accept the Terms.');
      return;
    }
    setErr('');
    onRegister(data);
  };

  return (
    <AuthShell
      side={
        <AuthSide
          title="Start monitoring with AI in minutes"
          sub="Connect any internet-accessible RTSP camera, describe what to watch for, and let Aperture handle the rest."
          points={[
            { i: '◉', t: 'Bring any RTSP camera', d: 'Hikvision, Dahua, Axis, NVRs and more' },
            { i: '✦', t: 'Describe what to watch for', d: 'Plain-English rules per camera' },
            { i: '⏱', t: 'Alerts in seconds', d: 'Real-time notifications when it matters' },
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
        Create account
      </div>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: '-0.02em',
          marginBottom: 18,
        }}
      >
        Sign up for Aperture
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Input
          label="Full name"
          placeholder="Alex Chen"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <Input
          label="Work email"
          type="email"
          placeholder="alex@company.com"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <Input
          label="Organization name"
          placeholder="Acme Healthcare"
          value={data.org}
          onChange={(e) => setData({ ...data, org: e.target.value })}
        />
        <Select
          label="Country"
          value={data.country}
          onChange={(e) => setData({ ...data, country: e.target.value })}
          options={COUNTRIES}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Input
            label="Password"
            type="password"
            placeholder="Min 8 characters"
            value={data.pwd}
            onChange={(e) => setData({ ...data, pwd: e.target.value })}
          />
          <Input
            label="Confirm"
            type="password"
            placeholder="Re-enter"
            value={data.confirm}
            onChange={(e) => setData({ ...data, confirm: e.target.value })}
          />
        </div>
        <label
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 8,
            fontSize: 12,
            color: 'var(--text2)',
            cursor: 'pointer',
            marginTop: 4,
            lineHeight: 1.4,
          }}
        >
          <input
            type="checkbox"
            checked={data.terms}
            onChange={(e) => setData({ ...data, terms: e.target.checked })}
            style={{ accentColor: 'var(--accent)', marginTop: 2 }}
          />
          <span>
            I agree to the{' '}
            <span style={{ color: 'var(--accent)' }}>Terms</span> and{' '}
            <span style={{ color: 'var(--accent)' }}>Privacy Policy</span>
          </span>
        </label>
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
        <Btn variant="primary" size="lg" fullWidth onClick={submit}>
          Create account →
        </Btn>
      </div>

      <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--text3)' }}>
        Already have an account?{' '}
        <span
          onClick={onGotoLogin}
          style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 500 }}
        >
          Log in →
        </span>
      </div>
    </AuthShell>
  );
}
