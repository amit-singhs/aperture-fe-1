import { useState, useEffect } from 'react';
import { Phase, NavId, UserProfile, Session } from './types';
import { DEMO_ALERTS } from './data/demo';

import GlowOrbs from './components/ui/GlowOrbs';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

import LoginScreen from './components/auth/LoginScreen';
import RegisterScreen from './components/auth/RegisterScreen';
import ChoosePlanScreen from './components/onboarding/ChoosePlanScreen';
import OnboardingWizard from './components/onboarding/OnboardingWizard';

import DashboardScreen from './screens/DashboardScreen';
import CamerasScreen from './screens/CamerasScreen';
import CameraDetailScreen from './screens/CameraDetailScreen';
import AlertsScreen from './screens/AlertsScreen';
import AlertDetailScreen from './screens/AlertDetailScreen';
import LogsScreen from './screens/LogsScreen';
import BillingScreen from './screens/BillingScreen';
import TeamScreen from './screens/TeamScreen';
import MobileScreen from './screens/MobileScreen';
import SettingsScreen from './screens/SettingsScreen';
import SupportScreen from './screens/SupportScreen';

const STORAGE_KEY = 'aperture-session-v1';

const loadSession = (): Session | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
};

const saveSession = (s: Session) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {}
};

const clearSession = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Chen',
  email: 'alex@acme.com',
  plan: 'pro',
  orgName: 'Acme Healthcare',
};

export default function App() {
  const [phase, setPhase] = useState<Phase>('login');
  const [nav, setNav] = useState<NavId>('dashboard');
  const [openCam, setOpenCam] = useState<string | null>(null);
  const [openAlert, setOpenAlert] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [hasCameras, setHasCameras] = useState(false);

  useEffect(() => {
    const s = loadSession();
    if (s && s.onboarded) {
      setProfile((p) => ({ ...p, ...s.profile }));
      setHasCameras(s.hasCameras !== false);
      setPhase('app');
    }
  }, []);

  const handleLogin = ({ email }: { email: string }) => {
    const s = loadSession();
    if (s && s.onboarded) {
      setProfile((p) => ({ ...p, ...s.profile, email }));
      setHasCameras(s.hasCameras !== false);
      setPhase('app');
    } else {
      setProfile((p) => ({ ...p, email }));
      setPhase('plan');
    }
  };

  const handleRegister = (data: { name?: string; email?: string; org?: string }) => {
    setProfile((p) => ({
      ...p,
      name: data.name || p.name,
      email: data.email || p.email,
      orgName: data.org || p.orgName,
    }));
    setPhase('plan');
  };

  const handlePlan = (data: { plan?: string }) => {
    const next = { ...profile, plan: data.plan || 'pro' };
    saveSession({ onboarded: true, profile: next, hasCameras: false });
    setProfile(next);
    setHasCameras(false);
    setPhase('app');
    setNav('dashboard');
  };

  const handleCameraSetupComplete = (data: { plan?: string; orgName?: string }) => {
    const next = { ...profile, plan: data.plan || profile.plan, orgName: data.orgName || profile.orgName };
    saveSession({ onboarded: true, profile: next, hasCameras: true });
    setProfile(next);
    setHasCameras(true);
    setPhase('app');
    setNav('dashboard');
  };

  const handleLogout = () => {
    clearSession();
    setPhase('login');
    setNav('dashboard');
    setHasCameras(false);
    setOpenCam(null);
    setOpenAlert(null);
  };

  const handleSkipPlan = () => {
    saveSession({ onboarded: true, profile, hasCameras: false });
    setHasCameras(false);
    setPhase('app');
    setNav('dashboard');
  };

  const newAlerts = DEMO_ALERTS.filter((a) => a.status === 'new').length;

  if (phase === 'login') {
    return <LoginScreen onLogin={handleLogin} onGotoRegister={() => setPhase('register')} />;
  }
  if (phase === 'register') {
    return <RegisterScreen onRegister={handleRegister} onGotoLogin={() => setPhase('login')} />;
  }
  if (phase === 'plan') {
    return <ChoosePlanScreen onChoose={handlePlan} onSkip={handleSkipPlan} />;
  }
  if (phase === 'camera_setup') {
    return <OnboardingWizard onComplete={handleCameraSetupComplete} />;
  }

  let body: React.ReactNode;
  if (openAlert) {
    body = (
      <AlertDetailScreen
        alertId={openAlert}
        onBack={() => setOpenAlert(null)}
        onCamOpen={(cid) => { setOpenAlert(null); setOpenCam(cid); setNav('cameras'); }}
      />
    );
  } else if (openCam) {
    body = (
      <CameraDetailScreen
        camId={openCam}
        onBack={() => setOpenCam(null)}
        onAlertOpen={(aid) => { setOpenCam(null); setOpenAlert(aid); setNav('alerts'); }}
      />
    );
  } else {
    switch (nav) {
      case 'dashboard':
        body = <DashboardScreen onNav={setNav} plan={profile.plan} hasCameras={hasCameras} onAddCamera={() => setPhase('camera_setup')} />;
        break;
      case 'cameras':
        body = <CamerasScreen onOpen={setOpenCam} onAdd={() => setPhase('camera_setup')} hasCameras={hasCameras} />;
        break;
      case 'alerts':
        body = <AlertsScreen onOpen={setOpenAlert} />;
        break;
      case 'logs':
        body = <LogsScreen />;
        break;
      case 'billing':
        body = <BillingScreen plan={profile.plan} />;
        break;
      case 'team':
        body = <TeamScreen />;
        break;
      case 'mobile':
        body = <MobileScreen />;
        break;
      case 'settings':
        body = <SettingsScreen />;
        break;
      case 'support':
        body = <SupportScreen />;
        break;
      default:
        body = <DashboardScreen onNav={setNav} plan={profile.plan} hasCameras={hasCameras} onAddCamera={() => setPhase('camera_setup')} />;
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)', position: 'relative' }}>
      <GlowOrbs />
      <Sidebar
        active={nav}
        setActive={(v) => { setOpenCam(null); setOpenAlert(null); setNav(v); }}
        userName={profile.name}
        plan={profile.plan}
        alertCount={newAlerts}
      />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        <Topbar orgName={profile.orgName} alertCount={newAlerts} onLogout={handleLogout} />
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>{body}</div>
      </div>
    </div>
  );
}
