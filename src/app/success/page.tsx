'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Download, MessageCircle, Home, Trophy, Clock, Shield, Sparkles } from 'lucide-react';
import GlowButton from '@/components/shared/GlowButton';
import ParticleField from '@/components/shared/ParticleField';
import { useSessionStore } from '@/lib/session-state';

function ConfettiPiece({ index }: { index: number }) {
  const style = useMemo(() => ({
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 3}s`,
    animationDuration: `${3 + Math.random() * 4}s`,
  }), []);

  const color = useMemo(() => {
    const colors = ['#f59e0b', '#06b6d4', '#10b981', '#3b82f6', '#8b5cf6', '#ef4444', '#fbbf24'];
    return colors[index % colors.length];
  }, [index]);

  return (
    <div
      style={{
        position: 'absolute',
        top: '-10px',
        ...style,
        width: `${6 + Math.random() * 8}px`,
        height: `${6 + Math.random() * 8}px`,
        background: color,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        animation: `confettiFall ${style.animationDuration} ease-in-out ${style.animationDelay} infinite`,
        opacity: 0.8,
      }}
    />
  );
}

export default function SuccessPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(89 * 60); // 89 minutes
  const auditTrail = useSessionStore((s) => s.auditTrail);
  const loanOffer = useSessionStore((s) => s.loanOffer);
  const userInfo = useSessionStore((s) => s.userInfo);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((t) => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatCountdown = useCallback((seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--aura-void)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <ParticleField particleCount={30} />

      {/* Confetti */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
        {Array.from({ length: 50 }).map((_, i) => (
          <ConfettiPiece key={i} index={i} />
        ))}
      </div>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 3,
        maxWidth: '640px',
        margin: '0 auto',
        padding: '60px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '32px',
      }}>
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 12, delay: 0.2 }}
        >
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 60px rgba(16, 185, 129, 0.4), 0 0 120px rgba(16, 185, 129, 0.1)',
            position: 'relative',
          }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
            >
              <Trophy size={44} color="white" />
            </motion.div>

            {/* Ring pulses */}
            {[1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ textAlign: 'center' }}
        >
          <h1 style={{
            fontSize: 'clamp(28px, 5vw, 42px)',
            fontWeight: 800,
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #10b981, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Congratulations! 🎉
          </h1>
          <p style={{
            fontSize: '16px',
            color: '#94a3b8',
            lineHeight: 1.6,
          }}>
            Your loan has been approved and signed. Funds are being processed.
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            padding: '28px 40px',
            borderRadius: '20px',
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            textAlign: 'center',
            width: '100%',
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '12px',
          }}>
            <Clock size={16} color="#10b981" />
            <span style={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#10b981',
              letterSpacing: '0.1em',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              FUNDS DISBURSEMENT COUNTDOWN
            </span>
          </div>
          <div style={{
            fontSize: '48px',
            fontWeight: 800,
            color: '#10b981',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '0.05em',
            textShadow: '0 0 30px rgba(16, 185, 129, 0.3)',
          }}>
            {formatCountdown(countdown)}
          </div>
          <p style={{
            fontSize: '13px',
            color: '#64748b',
            marginTop: '8px',
          }}>
            Estimated time until ₹15,00,000 hits your bank account
          </p>
        </motion.div>

        {/* BTS Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{
            padding: '24px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08), rgba(251, 191, 36, 0.04))',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #b45309, #f59e0b)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 30px rgba(245, 158, 11, 0.3)',
            flexShrink: 0,
          }}>
            <Sparkles size={28} color="white" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
              <span style={{
                fontSize: '28px',
                fontWeight: 800,
                color: '#f59e0b',
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                84
              </span>
              <span style={{ fontSize: '14px', color: '#64748b' }}>/ 100</span>
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#e2e8f0', marginBottom: '4px' }}>
              Behavioral Trust Score™ — Premium
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>
              Your score unlocked a preferential interest rate of 11.5% and express processing.
            </div>
          </div>
        </motion.div>

        {/* Loan Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          style={{
            padding: '24px',
            borderRadius: '20px',
            background: 'rgba(13, 24, 41, 0.6)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(59, 130, 246, 0.15)',
            width: '100%',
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
            LOAN SUMMARY
          </div>

          {[
            { label: 'Loan Amount', value: '₹15,00,000' },
            { label: 'Interest Rate', value: '11.5% p.a.' },
            { label: 'Tenure', value: '36 months' },
            { label: 'Monthly EMI', value: '₹49,482' },
            { label: 'Processing Fee', value: '₹15,000' },
            { label: 'Total Payable', value: '₹17,81,352' },
          ].map((item, i) => (
            <div key={item.label} style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 0',
              borderBottom: i < 5 ? '1px solid rgba(100, 116, 139, 0.1)' : 'none',
            }}>
              <span style={{ fontSize: '13px', color: '#64748b' }}>{item.label}</span>
              <span style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#e2e8f0',
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Audit Trail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          style={{
            padding: '24px',
            borderRadius: '20px',
            background: 'rgba(13, 24, 41, 0.6)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(59, 130, 246, 0.15)',
            width: '100%',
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
            AUDIT TRAIL
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            {auditTrail.slice(-6).map((event) => (
              <div key={event.id} style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(4, 8, 18, 0.55)',
                border: '1px solid rgba(100,116,139,0.14)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '6px' }}>
                  <span style={{ color: '#06b6d4', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {event.category}
                  </span>
                  <span style={{ color: '#64748b', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace" }}>
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div style={{ color: '#e2e8f0', fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>
                  {event.title}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '12px', lineHeight: 1.5 }}>
                  {event.detail}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Decision Snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15 }}
          style={{
            padding: '24px',
            borderRadius: '20px',
            background: 'rgba(16, 185, 129, 0.06)',
            border: '1px solid rgba(16, 185, 129, 0.18)',
            width: '100%',
          }}
        >
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#10b981', letterSpacing: '0.1em', fontFamily: "'JetBrains Mono', monospace", marginBottom: '12px' }}>
            DECISION SNAPSHOT
          </div>
          <div style={{ display: 'grid', gap: '8px', fontSize: '13px', color: '#e2e8f0' }}>
            <div>Consent: <strong style={{ color: '#10b981' }}>{userInfo.consent ?? 'pending'}</strong></div>
            <div>Age: <strong style={{ color: '#10b981' }}>{userInfo.age_estimate ? `${userInfo.age_estimate} yrs` : 'pending'}</strong></div>
            <div>Risk band: <strong style={{ color: '#10b981' }}>{userInfo.risk_band ?? 'pending'}</strong></div>
            <div>Policy: <strong style={{ color: '#10b981' }}>{userInfo.policy_result ?? 'pending'}</strong></div>
            <div>Offer: <strong style={{ color: '#10b981' }}>{loanOffer ? `₹${loanOffer.amount.toLocaleString('en-IN')}` : 'pending'}</strong></div>
          </div>
        </motion.div>

        {/* WhatsApp notification preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          style={{
            padding: '20px',
            borderRadius: '16px',
            background: '#1f2c33',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <MessageCircle size={16} color="#25d366" />
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#25d366' }}>
              WhatsApp Notification Sent
            </span>
          </div>
          <div className="wa-bubble wa-bubble-bot" style={{ maxWidth: '100%' }}>
            <p style={{ fontSize: '13px', color: '#e2e8f0', lineHeight: 1.6 }}>
              ✅ <strong>Loan Approved!</strong><br /><br />
              Dear Rahul, your personal loan of ₹15,00,000 has been approved at 11.5% p.a.<br /><br />
              📄 Loan Agreement: <span style={{ color: '#06b6d4' }}>loan-agreement-RS2026.pdf</span><br />
              🏦 Disbursement: Within 89 minutes<br /><br />
              Your BTS™ Score: <strong>84/100 (Premium)</strong><br />
              This score unlocked 0.5% rate reduction.<br /><br />
              Thank you for choosing Poonawalla Fincorp! 🙏
            </p>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <GlowButton
            variant="primary"
            size="md"
            icon={<Download size={16} />}
          >
            Download Agreement
          </GlowButton>
          <GlowButton
            variant="ghost"
            size="md"
            onClick={() => router.push('/')}
            icon={<Home size={16} />}
          >
            Back to Home
          </GlowButton>
        </motion.div>

        {/* Footer badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '20px 0',
          }}
        >
          {[
            { icon: <Shield size={14} />, text: 'RBI Compliant' },
            { icon: <Shield size={14} />, text: 'E2E Encrypted' },
            { icon: <Shield size={14} />, text: 'ISO 27001' },
          ].map((badge) => (
            <div key={badge.text} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              color: '#475569',
            }}>
              {badge.icon}
              {badge.text}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
