'use client';

import { motion } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { useSessionStore, SessionPhase } from '@/lib/session-state';

const STEPS: Array<{ phase: SessionPhase; label: string; icon: string }> = [
  { phase: 'identity', label: 'Identity Verification', icon: '🛡️' },
  { phase: 'profile', label: 'Profile Assessment', icon: '🧠' },
  { phase: 'crunch', label: 'Risk Analysis', icon: '📊' },
  { phase: 'offer', label: 'Loan Offer', icon: '💰' },
];

const phaseOrder: SessionPhase[] = ['identity', 'profile', 'crunch', 'offer', 'success'];

export default function ProgressTracker() {
  const phase = useSessionStore((s) => s.phase);
  const currentIndex = phaseOrder.indexOf(phase);

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      style={{
        padding: '16px',
      }}
    >
      <div style={{
        fontSize: '11px',
        fontWeight: 700,
        color: '#64748b',
        letterSpacing: '0.1em',
        fontFamily: "'JetBrains Mono', monospace",
        marginBottom: '16px',
      }}>
        SESSION PROGRESS
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
        {STEPS.map((step, i) => {
          const stepIndex = phaseOrder.indexOf(step.phase);
          const isComplete = currentIndex > stepIndex;
          const isActive = currentIndex === stepIndex;
          const isPending = currentIndex < stepIndex;

          return (
            <div key={step.phase} className="progress-step" style={{
              paddingBottom: i < STEPS.length - 1 ? '20px' : '0',
            }}>
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div style={{
                  position: 'absolute',
                  left: '11px',
                  top: '28px',
                  bottom: '0',
                  width: '2px',
                  background: isComplete ? '#10b981' : 'rgba(100, 116, 139, 0.2)',
                  transition: 'background 0.5s ease',
                }} />
              )}

              {/* Node */}
              <div style={{
                position: 'absolute',
                left: '0',
                top: '2px',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isComplete ? '#10b981' : isActive ? '#1e40af' : 'rgba(100, 116, 139, 0.2)',
                border: isActive ? '2px solid #3b82f6' : 'none',
                transition: 'all 0.5s ease',
              }}>
                {isComplete ? (
                  <Check size={12} color="white" />
                ) : isActive ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Loader2 size={12} color="white" />
                  </motion.div>
                ) : (
                  <span style={{ fontSize: '10px' }}>{step.icon}</span>
                )}
              </div>

              {/* Label */}
              <div style={{ paddingLeft: '8px' }}>
                <div style={{
                  fontSize: '13px',
                  fontWeight: isActive ? 700 : 500,
                  color: isComplete ? '#10b981' : isActive ? '#e2e8f0' : '#64748b',
                  transition: 'color 0.3s ease',
                }}>
                  {step.label}
                </div>
                <div style={{
                  fontSize: '11px',
                  color: '#475569',
                  marginTop: '2px',
                }}>
                  {isComplete ? '✓ Complete' : isActive ? 'In progress...' : 'Pending'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
