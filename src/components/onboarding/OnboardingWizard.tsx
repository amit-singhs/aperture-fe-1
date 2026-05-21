import { useState } from 'react';
import GlowOrbs from '../ui/GlowOrbs';
import ApertureIcon from '../ui/ApertureIcon';
import Stepper from './Stepper';
import StepCamera from './steps/StepCamera';
import StepPreview from './steps/StepPreview';
import StepContext from './steps/StepContext';
import StepFreq from './steps/StepFreq';
import StepDone from './steps/StepDone';
import { ONBOARDING_STEPS } from '../../data/demo';
import type { OnboardingData } from '../../types';

interface Props {
  onComplete: (data: OnboardingData) => void;
}

export default function OnboardingWizard({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({
    plan: 'pro',
    billing: 'monthly',
    tz: 'Asia/Kolkata',
    normalInt: '60 sec',
    alertInt: '30 sec',
    cooldown: '5 min',
    motion: true,
    severity: 'medium',
  });

  const next = () => setStep((s) => Math.min(s + 1, ONBOARDING_STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '30px 24px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflowY: 'auto',
      }}
    >
      <GlowOrbs />

      {/* Header bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: 920,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ApertureIcon size={26} glowing />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, letterSpacing: '-0.03em' }}>
            Aperture
          </span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
          Step {step + 1} of {ONBOARDING_STEPS.length}
        </div>
      </div>

      <div
        className="fade-up"
        style={{
          width: '100%',
          maxWidth: 920,
          marginTop: 32,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <Stepper current={step} />
        </div>
        <div
          style={{
            background: 'linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))',
            border: '1px solid var(--border2)',
            borderRadius: 18,
            padding: 30,
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          }}
        >
          {step === 0 && (
            <StepCamera data={data} setData={setData} onNext={next} onBack={null} />
          )}
          {step === 1 && <StepPreview data={data} onNext={next} onBack={back} />}
          {step === 2 && (
            <StepContext data={data} setData={setData} onNext={next} onBack={back} />
          )}
          {step === 3 && (
            <StepFreq data={data} setData={setData} onNext={next} onBack={back} />
          )}
          {step === 4 && (
            <StepDone data={data} onFinish={() => onComplete(data)} onAddAnother={() => setStep(0)} />
          )}
        </div>
      </div>
    </div>
  );
}
