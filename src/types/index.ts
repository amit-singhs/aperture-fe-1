export type Phase = 'login' | 'register' | 'plan' | 'camera_setup' | 'app';

export type NavId =
  | 'dashboard'
  | 'cameras'
  | 'alerts'
  | 'logs'
  | 'billing'
  | 'team'
  | 'mobile'
  | 'settings'
  | 'support';

export type CameraStatus = 'online' | 'offline' | 'paused' | 'error';
export type AlertStatus = 'new' | 'acknowledged' | 'dismissed' | 'escalated';
export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';
export type BadgeColor = 'accent' | 'teal' | 'green' | 'amber' | 'blue' | 'red' | 'muted';
export type BtnVariant = 'primary' | 'ghost' | 'outline' | 'danger' | 'plain' | 'subtle';
export type BtnSize = 'sm' | 'md' | 'lg';

export interface Camera {
  id: string;
  name: string;
  location: string;
  status: CameraStatus;
  alert: boolean;
  interval: string;
  lastAlert: string;
  lastFrame: string;
  lastCheck: string;
  vendor: string;
  desc: string;
  watch: string;
  ignore: string;
  severity: AlertSeverity;
}

export interface Alert {
  id: string;
  cameraId: string;
  cameraName: string;
  event: string;
  summary: string;
  severity: AlertSeverity;
  status: AlertStatus;
  time: string;
  confidence: number;
}

export interface AILog {
  id: string;
  time: string;
  cameraName: string;
  desc: string;
  event: string | null;
  confidence: number;
  latency: string;
}

export interface Invoice {
  id: string;
  date: string;
  amount: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Operator' | 'Viewer';
  scope: string;
  lastActive: string;
  status: 'active' | 'pending';
}

export interface Device {
  id: string;
  name: string;
  platform: 'iOS' | 'Android';
  lastActive: string;
  push: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: number | null;
  yearly: number | null;
  cameras: number | string;
  interval: string;
  retention: string;
  desc: string;
  features: string[];
  highlight?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  plan: string;
  orgName: string;
}

export interface OnboardingData {
  plan: string;
  billing: string;
  camName?: string;
  camLoc?: string;
  rtsp?: string;
  user?: string;
  pwd?: string;
  vendor?: string;
  tz?: string;
  normalScene?: string;
  watch?: string;
  ignore?: string;
  severity?: string;
  hours?: string;
  normalInt?: string;
  alertInt?: string;
  cooldown?: string;
  motion?: boolean;
  orgName?: string;
}

export interface Session {
  onboarded: boolean;
  profile: UserProfile;
  hasCameras: boolean;
}
