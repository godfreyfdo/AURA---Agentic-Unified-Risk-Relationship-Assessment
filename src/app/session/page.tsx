'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { useSessionStore } from '@/lib/session-state';
import { CONVERSATION_SCRIPT, BTS_EVENTS } from '@/lib/agents';
import VideoViewport from '@/components/session/VideoViewport';
import AgentHUD from '@/components/session/AgentHUD';
import ProgressTracker from '@/components/session/ProgressTracker';
import Subtitles from '@/components/session/Subtitles';
import BTSGauge from '@/components/session/BTSGauge';
import VoiceWaveform from '@/components/session/VoiceWaveform';
import AgentCrunch from '@/components/session/AgentCrunch';
import LoanOfferCard from '@/components/session/LoanOfferCard';
import { ShieldCheck, Mic, Fingerprint, Globe2 } from 'lucide-react';

export default function SessionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const store = useSessionStore();
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [sessionTime, setSessionTime] = useState(0);
  const [showScanBox, setShowScanBox] = useState(false);
  const [scanLabel, setScanLabel] = useState('');
  const [showLiveness, setShowLiveness] = useState(false);
  const [livenessStatus, setLivenessStatus] = useState('');
  const [voiceActive, setVoiceActive] = useState(false);
  const campaignId = searchParams.get('campaign');
  const campaignSource = searchParams.get('source');
  const campaignChannel = searchParams.get('channel');

  const sessionMetadata = store.sessionMetadata;
  const consentStatus = store.consentStatus;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const addTimer = useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timersRef.current.push(t);
    return t;
  }, []);

  // Session timer
  useEffect(() => {
    const interval = setInterval(() => setSessionTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  // Start session
  useEffect(() => {
    store.setPhase('identity');
    store.setSessionMetadata({
      campaignId: campaignId ?? 'unknown',
      source: campaignSource ?? 'unknown',
      channel: campaignChannel ?? 'unknown',
      startedAt: Date.now(),
      device: typeof navigator !== 'undefined' ? navigator.userAgent.split(') ')[0].slice(0, 48) : 'unknown',
      ipAddress: '172.16.0.24',
      geoLocation: 'Mumbai, IN',
    });
    store.addAuditEvent({
      category: 'session',
      title: 'Campaign session started',
      detail: `Entry accepted from ${campaignSource ?? 'unknown'} via ${campaignChannel ?? 'unknown'} with campaign ${campaignId ?? 'unknown'}.`,
    });
    runIdentityPhase();

    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // BTS events
  useEffect(() => {
    BTS_EVENTS.forEach((evt) => {
      addTimer(() => {
        store.setBtsScore(Math.min(100, store.btsScore + evt.delta));
      }, evt.time);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const runIdentityPhase = () => {
    // Sentinel starts
    addTimer(() => {
      store.updateAgent('sentinel', { status: 'active', message: 'Initializing face detection...' });
    }, 500);

    addTimer(() => {
      store.setConsentStatus('prompted');
      store.addMessage('ai', 'Please confirm your consent for video-based assessment and electronic data capture.');
      store.addAuditEvent({
        category: 'consent',
        title: 'Consent requested',
        detail: 'Customer prompted for explicit consent to record and process session data.',
      });
    }, 1200);

    addTimer(() => {
      store.addMessage('user', 'I consent to the video session, consent capture, and data processing for loan assessment.');
      store.setConsentStatus('granted');
      store.setUserInfo('consent', 'granted');
      store.setUserInfo('stt_consent_text', 'I consent to the video session, consent capture, and data processing for loan assessment.');
      store.addAuditEvent({
        category: 'consent',
        title: 'Consent granted',
        detail: 'Verbal consent captured through STT and marked as auditable.',
      });
    }, 2400);

    // Conversation messages
    CONVERSATION_SCRIPT.identity.forEach((msg) => {
      addTimer(() => store.addMessage('ai', msg.text), msg.delay);
    });

    // Liveness check
    addTimer(() => {
      store.updateAgent('sentinel', { message: 'Performing liveness check...', confidence: 45 });
      setShowLiveness(true);
      setLivenessStatus('LIVENESS: SCANNING...');
    }, 3000);

    addTimer(() => {
      store.updateAgent('sentinel', { message: 'Liveness confirmed!', confidence: 98, status: 'complete' });
      setLivenessStatus('LIVENESS: VERIFIED ✓');
    }, 7000);

    // Document scanning
    addTimer(() => {
      store.updateAgent('scribe', { status: 'active', message: 'Waiting for document...' });
    }, 9000);

    addTimer(() => {
      store.addMessage('ai', 'STT capture active. I will extract employment, income, loan purpose, and consent signals from your responses.');
      store.setUserInfo('stt_mode', 'active');
      store.addAuditEvent({
        category: 'stt',
        title: 'Speech-to-text enabled',
        detail: 'Live transcript extraction started for consent and income-related responses.',
      });
    }, 9600);

    addTimer(() => {
      setShowScanBox(true);
      setScanLabel('Position ID card in frame...');
      store.updateAgent('scribe', { message: 'Document detected, scanning...', confidence: 50 });
    }, 11000);

    addTimer(() => {
      setScanLabel('PAN: ABCDE1234F ✓ Extracting...');
      store.updateAgent('scribe', { message: 'PAN card extracted', confidence: 85 });
      store.setUserInfo('pan', 'ABCDE1234F');
      store.setUserInfo('name', 'Rahul Sharma');
      store.addAuditEvent({
        category: 'identity',
        title: 'Identity document extracted',
        detail: 'PAN data successfully parsed from video document capture.',
      });
    }, 14000);

    addTimer(() => {
      setScanLabel('✓ ALL DATA EXTRACTED');
      store.updateAgent('scribe', { status: 'complete', message: 'Documents verified', confidence: 97 });
    }, 16000);

    addTimer(() => {
      setShowScanBox(false);
      store.updateAgent('guardian', { status: 'active', message: 'KYC compliance check...' });
    }, 18000);

    addTimer(() => {
      store.updateAgent('guardian', { status: 'complete', message: 'KYC compliant ✓', confidence: 100 });
    }, 19500);

    // Transition to profile
    addTimer(() => {
      setShowLiveness(false);
      store.setPhase('profile');
      runProfilePhase();
    }, 21000);
  };

  const runProfilePhase = () => {
    // Empath starts
    addTimer(() => {
      store.updateAgent('empath', { status: 'active', message: 'Analyzing vocal patterns...' });
      setVoiceActive(true);
    }, 500);

    // Conversation
    CONVERSATION_SCRIPT.profile.forEach((msg) => {
      addTimer(() => store.addMessage('ai', msg.text), msg.delay);
    });

    // User responses (simulated)
    addTimer(() => {
      store.addMessage('user', 'I need it for expanding my retail business.');
    }, 5000);

    addTimer(() => {
      store.updateAgent('empath', { message: 'Confident tone detected', confidence: 72 });
    }, 6000);

    addTimer(() => {
      store.addMessage('user', 'Around 4 lakhs per month from my shop.');
    }, 12000);

    addTimer(() => {
      store.updateAgent('analyst', { status: 'active', message: 'Pulling CIBIL data...' });
    }, 13000);

    addTimer(() => {
      store.setCibilScore(745);
      store.updateAgent('analyst', { message: 'CIBIL: 745 — Good', confidence: 88 });
    }, 16000);

    addTimer(() => {
      store.updateAgent('sentinel', { message: 'Age estimation in progress...', confidence: 78, status: 'active' });
      store.addMessage('ai', 'Facial age estimation active. Comparing against declared identity and policy thresholds.');
    }, 16500);

    addTimer(() => {
      store.setUserInfo('age_estimate', '34');
      store.setUserInfo('age_confidence', '93');
      store.setUserInfo('age_status', 'validated');
      store.updateAgent('sentinel', { message: 'Age estimate: 34 years', confidence: 93, status: 'complete' });
      store.addAuditEvent({
        category: 'identity',
        title: 'Age estimate validated',
        detail: 'Facial age estimate matched policy band with high confidence.',
      });
    }, 18000);

    addTimer(() => {
      store.addMessage('user', 'About 3 years now.');
    }, 19000);

    addTimer(() => {
      store.updateAgent('empath', { message: 'No deception markers', confidence: 91 });
    }, 21000);

    addTimer(() => {
      store.addMessage('user', 'Yes, one car EMI of ₹12,000.');
    }, 25000);

    addTimer(() => {
      store.updateAgent('analyst', { status: 'complete', message: 'Risk profile: Low', confidence: 92 });
      store.updateAgent('empath', { status: 'complete', message: 'Trust signals: High', confidence: 94 });
      store.setUserInfo('risk_band', 'low');
      store.setUserInfo('risk_score', '78');
      store.setUserInfo('policy_result', 'eligible');
      store.setUserInfo('policy_reason', 'Age within policy band, CIBIL strong, and consistency high.');
      store.addAuditEvent({
        category: 'risk',
        title: 'Risk profile completed',
        detail: 'Low-risk classification assigned using bureau, behavioral, and identity signals.',
      });
      store.addAuditEvent({
        category: 'policy',
        title: 'Policy check passed',
        detail: 'Customer deemed eligible under current policy rules.',
      });
      setVoiceActive(false);
    }, 29000);

    // Transition to crunch
    addTimer(() => {
      store.setPhase('crunch');
      runCrunchPhase();
    }, 31000);
  };

  const runCrunchPhase = () => {
    addTimer(() => {
      store.updateAgent('architect', { status: 'active', message: 'Computing offer matrix...' });
    }, 1000);

    addTimer(() => {
      store.setBtsScore(84);
    }, 3000);

    addTimer(() => {
      store.updateAgent('architect', { message: 'Offer structured', confidence: 95 });
      store.addAuditEvent({
        category: 'offer',
        title: 'Offer matrix computed',
        detail: 'Personalized terms prepared from BTS and policy evaluation.',
      });
    }, 4000);

    addTimer(() => {
      store.updateAgent('guardian', { status: 'active', message: 'Final compliance check...' });
    }, 5000);

    addTimer(() => {
      store.updateAgent('guardian', { status: 'complete', message: 'Approved ✓', confidence: 100 });
      store.updateAgent('architect', { status: 'complete', message: 'Offer ready', confidence: 98 });
      store.addAuditEvent({
        category: 'offer',
        title: 'Offer approved',
        detail: 'Final compliance check passed and offer marked ready for acceptance.',
      });
    }, 7000);

    // Transition to offer
    addTimer(() => {
      store.setPhase('offer');
      store.addAuditEvent({
        category: 'offer',
        title: 'Offer presented',
        detail: 'Personalized offer rendered to the customer for review and acceptance.',
      });
      CONVERSATION_SCRIPT.offer.forEach((msg) => {
        addTimer(() => store.addMessage('ai', msg.text), msg.delay);
      });
    }, 9000);
  };

  const handleOfferAccept = () => {
    store.setPhase('success');
    store.addAuditEvent({
      category: 'disbursement',
      title: 'Offer accepted',
      detail: 'Customer accepted the approved loan offer and completed the journey.',
    });
    router.push('/success');
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const phase = store.phase;
  const showVideo = phase === 'identity' || phase === 'profile';
  const showCrunch = phase === 'crunch';
  const showOffer = phase === 'offer';

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--aura-void)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Top Bar */}
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 20px',
        borderBottom: '1px solid rgba(59, 130, 246, 0.1)',
        background: 'rgba(4, 8, 18, 0.8)',
        backdropFilter: 'blur(20px)',
        zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, #06b6d4, #1e40af)',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)',
          }} />
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#e2e8f0' }}>AURA Session</div>
            <div style={{
              fontSize: '10px',
              color: '#06b6d4',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              SECURE · ENCRYPTED · RBI COMPLIANT
            </div>
            {(campaignId || campaignSource || campaignChannel) && (
              <div style={{ marginTop: '4px', fontSize: '10px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
                {campaignId ? `CAMPAIGN ${campaignId}` : 'CAMPAIGN LINK'}
                {campaignSource ? ` · ${campaignSource}` : ''}
                {campaignChannel ? ` · ${campaignChannel}` : ''}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Timer */}
          <div style={{
            padding: '4px 12px',
            borderRadius: '8px',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            fontSize: '13px',
            fontWeight: 600,
            color: '#3b82f6',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            {formatTime(sessionTime)}
          </div>

          {/* End call */}
          <button
            onClick={() => router.push('/')}
            style={{
              padding: '6px 16px',
              borderRadius: '8px',
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#ef4444',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            End Session
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '260px 1fr 240px',
        gridTemplateRows: '1fr auto',
        gap: '0',
        overflow: 'hidden',
      }}>
        {/* Left: Agent HUD */}
        <div style={{
          borderRight: '1px solid rgba(59, 130, 246, 0.08)',
          overflowY: 'auto',
          background: 'rgba(4, 8, 18, 0.5)',
        }}>
          <AgentHUD />
        </div>

        {/* Center: Main Viewport */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}>
          <div style={{ flex: 1, padding: '12px', position: 'relative' }}>
            <AnimatePresence mode="wait">
              {showVideo && (
                <motion.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.3 }}
                  style={{ width: '100%', height: '100%' }}
                >
                  <VideoViewport
                    showScanBox={showScanBox}
                    scanLabel={scanLabel}
                    showLiveness={showLiveness}
                    livenessStatus={livenessStatus}
                  />
                </motion.div>
              )}

              {showCrunch && (
                <motion.div
                  key="crunch"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AgentCrunch />
                </motion.div>
              )}

              {showOffer && (
                <motion.div
                  key="offer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px',
                  }}
                >
                  <LoanOfferCard onAccept={handleOfferAccept} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom: Subtitles + Waveform */}
          <div style={{
            padding: '12px 20px 16px',
            borderTop: '1px solid rgba(59, 130, 246, 0.08)',
            background: 'rgba(4, 8, 18, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            alignItems: 'center',
          }}>
            {(phase === 'profile' || phase === 'identity') && (
              <VoiceWaveform active={voiceActive} />
            )}
            <Subtitles />
          </div>
        </div>

        {/* Right: Progress + BTS */}
        <div style={{
          borderLeft: '1px solid rgba(59, 130, 246, 0.08)',
          overflowY: 'auto',
          background: 'rgba(4, 8, 18, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}>
          <div style={{ padding: '12px 12px 0' }}>
            <div style={{
              border: '1px solid rgba(100,116,139,0.18)',
              borderRadius: '14px',
              padding: '12px',
              background: 'rgba(8,15,31,0.65)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <ShieldCheck size={15} style={{ color: '#06b6d4' }} />
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#e2e8f0' }}>Consent + STT</div>
              </div>
              <div style={{ display: 'grid', gap: '8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace" }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ color: '#64748b' }}>Consent</span>
                  <span style={{ color: consentStatus === 'granted' ? '#10b981' : '#f59e0b' }}>{consentStatus.toUpperCase()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ color: '#64748b' }}>STT</span>
                  <span style={{ color: '#06b6d4' }}>{store.userInfo.stt_mode === 'active' ? 'ACTIVE' : 'IDLE'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ color: '#64748b' }}>Geo</span>
                  <span style={{ color: '#e2e8f0' }}>{sessionMetadata?.geoLocation ?? 'pending'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ color: '#64748b' }}>Device</span>
                  <span style={{ color: '#e2e8f0' }}>{sessionMetadata?.device ?? 'pending'}</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: '0 12px' }}>
            <div style={{
              border: '1px solid rgba(100,116,139,0.18)',
              borderRadius: '14px',
              padding: '12px',
              background: 'rgba(8,15,31,0.65)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <Fingerprint size={15} style={{ color: '#f59e0b' }} />
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#e2e8f0' }}>Risk & Policy</div>
              </div>
              <div style={{ display: 'grid', gap: '8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace" }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ color: '#64748b' }}>Age</span>
                  <span style={{ color: '#e2e8f0' }}>{store.userInfo.age_estimate ? `${store.userInfo.age_estimate} yrs` : 'pending'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ color: '#64748b' }}>Risk band</span>
                  <span style={{ color: store.userInfo.risk_band === 'low' ? '#10b981' : '#f59e0b' }}>{(store.userInfo.risk_band ?? 'pending').toUpperCase()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ color: '#64748b' }}>Policy</span>
                  <span style={{ color: store.userInfo.policy_result === 'eligible' ? '#10b981' : '#ef4444' }}>{(store.userInfo.policy_result ?? 'pending').toUpperCase()}</span>
                </div>
                <div style={{ color: '#64748b', lineHeight: 1.5 }}>
                  {store.userInfo.policy_reason ?? 'Waiting for policy engine output...'}
                </div>
              </div>
            </div>
          </div>

          <ProgressTracker />
          {(phase === 'profile' || phase === 'crunch' || phase === 'offer') && (
            <div style={{ padding: '0 12px 12px' }}>
              <BTSGauge />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
