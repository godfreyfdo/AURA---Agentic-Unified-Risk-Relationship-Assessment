'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Fingerprint, Check, TrendingDown, Clock, Percent } from 'lucide-react';
import { useSessionStore } from '@/lib/session-state';
import { calculateBTS, calculateEMI, getNegotiationRange } from '@/lib/bts-engine';
import GlowButton from '@/components/shared/GlowButton';

export default function LoanOfferCard({ onAccept }: { onAccept: () => void }) {
  const { btsScore, cibilScore, loanOffer, setLoanOffer } = useSessionStore();
  const [negotiating, setNegotiating] = useState(false);
  const [negotiationCount, setNegotiationCount] = useState(0);
  const [showBiometric, setShowBiometric] = useState(false);
  const [biometricDone, setBiometricDone] = useState(false);
  const [showRolling, setShowRolling] = useState(false);

  const breakdown = calculateBTS(btsScore, cibilScore || 720);
  const range = getNegotiationRange(breakdown.total);

  // Initial offer
  useEffect(() => {
    if (!loanOffer) {
      const rate = range.minRate + (range.maxRate - range.minRate) * 0.5;
      const amount = 1500000;
      const tenure = 36;
      setLoanOffer({
        amount,
        interestRate: parseFloat(rate.toFixed(1)),
        tenure,
        emi: calculateEMI(amount, rate, tenure),
        processingFee: Math.round(amount * 0.01),
      });
    }
  }, [loanOffer, range, setLoanOffer]);

  const handleNegotiate = () => {
    if (negotiationCount >= 2 || !loanOffer) return;
    setNegotiating(true);
    setShowRolling(true);

    setTimeout(() => {
      const newRate = Math.max(range.minRate, loanOffer.interestRate - 0.5);
      const newEmi = calculateEMI(loanOffer.amount, newRate, loanOffer.tenure);
      setLoanOffer({
        ...loanOffer,
        interestRate: parseFloat(newRate.toFixed(1)),
        emi: newEmi,
      });
      setNegotiationCount((c) => c + 1);
      setNegotiating(false);
      setTimeout(() => setShowRolling(false), 800);
    }, 2000);
  };

  const handleSign = () => {
    setShowBiometric(true);
    setTimeout(() => {
      setBiometricDone(true);
      setTimeout(onAccept, 1500);
    }, 3000);
  };

  if (!loanOffer) return null;

  const savings = negotiationCount > 0
    ? Math.round((calculateEMI(loanOffer.amount, range.maxRate * 0.85, loanOffer.tenure) - loanOffer.emi) * loanOffer.tenure)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', damping: 20 }}
      style={{
        maxWidth: '480px',
        width: '100%',
        margin: '0 auto',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, rgba(13, 24, 41, 0.9), rgba(4, 8, 18, 0.95))',
        backdropFilter: 'blur(30px)',
        border: '1px solid rgba(245, 158, 11, 0.2)',
        overflow: 'hidden',
        boxShadow: '0 0 60px rgba(245, 158, 11, 0.1), 0 25px 50px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Gold top bar */}
      <div style={{
        height: '3px',
        background: 'linear-gradient(90deg, #b45309, #f59e0b, #fbbf24, #f59e0b, #b45309)',
      }} />

      {/* Header */}
      <div style={{ padding: '28px 28px 0' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}>
          <div>
            <div style={{
              fontSize: '10px',
              color: '#f59e0b',
              fontWeight: 700,
              letterSpacing: '0.1em',
              fontFamily: "'JetBrains Mono', monospace",
              marginBottom: '4px',
            }}>
              PERSONALIZED OFFER
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#e2e8f0' }}>
              Your Loan Package
            </h3>
          </div>
          <div style={{
            padding: '6px 14px',
            borderRadius: '20px',
            background: `${breakdown.gradeColor}15`,
            border: `1px solid ${breakdown.gradeColor}30`,
            fontSize: '11px',
            fontWeight: 700,
            color: breakdown.gradeColor,
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            BTS: {breakdown.total}
          </div>
        </div>
      </div>

      {/* Amount */}
      <div style={{ padding: '20px 28px', textAlign: 'center' }}>
        <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '8px' }}>
          APPROVED AMOUNT
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={loanOffer.amount}
            initial={showRolling ? { y: 30, opacity: 0 } : {}}
            animate={{ y: 0, opacity: 1 }}
            style={{
              fontSize: '42px',
              fontWeight: 800,
              color: '#f59e0b',
              fontFamily: "'Syne', sans-serif",
            }}
          >
            ₹{(loanOffer.amount / 100000).toFixed(0)}L
          </motion.div>
        </AnimatePresence>
        <div style={{ fontSize: '12px', color: '#64748b' }}>
          ₹{loanOffer.amount.toLocaleString('en-IN')}
        </div>
      </div>

      {/* Terms Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '1px',
        margin: '0 28px',
        borderRadius: '12px',
        overflow: 'hidden',
        background: 'rgba(245, 158, 11, 0.1)',
      }}>
        {[
          {
            label: 'Interest Rate',
            value: `${loanOffer.interestRate}%`,
            icon: <Percent size={14} />,
            highlight: negotiationCount > 0,
          },
          {
            label: 'Tenure',
            value: `${loanOffer.tenure} months`,
            icon: <Clock size={14} />,
            highlight: false,
          },
          {
            label: 'Monthly EMI',
            value: `₹${loanOffer.emi.toLocaleString('en-IN')}`,
            icon: <TrendingDown size={14} />,
            highlight: negotiationCount > 0,
          },
        ].map((item) => (
          <div key={item.label} style={{
            padding: '16px 12px',
            textAlign: 'center',
            background: 'rgba(4, 8, 18, 0.6)',
          }}>
            <div style={{ color: '#64748b', marginBottom: '6px' }}>{item.icon}</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.value}
                initial={showRolling ? { y: 20, opacity: 0 } : {}}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  color: item.highlight ? '#10b981' : '#e2e8f0',
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: '4px',
                }}
              >
                {item.value}
              </motion.div>
            </AnimatePresence>
            <div style={{ fontSize: '10px', color: '#64748b' }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* Processing Fee */}
      <div style={{
        margin: '16px 28px',
        padding: '10px 16px',
        borderRadius: '10px',
        background: 'rgba(6, 182, 212, 0.05)',
        border: '1px solid rgba(6, 182, 212, 0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '12px',
      }}>
        <span style={{ color: '#64748b' }}>Processing Fee (1%)</span>
        <span style={{ color: '#e2e8f0', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>
          ₹{loanOffer.processingFee.toLocaleString('en-IN')}
        </span>
      </div>

      {/* Savings badge */}
      {negotiationCount > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{
            margin: '0 28px 16px',
            padding: '10px 16px',
            borderRadius: '10px',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <ArrowDown size={14} color="#10b981" />
          <span style={{ fontSize: '12px', color: '#10b981', fontWeight: 600 }}>
            Rate reduced! You save ₹{Math.abs(savings).toLocaleString('en-IN')} over the loan tenure.
          </span>
        </motion.div>
      )}

      {/* Actions */}
      <div style={{ padding: '8px 28px 28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {!showBiometric ? (
          <>
            <GlowButton
              variant="gold"
              size="lg"
              onClick={handleSign}
              icon={<Fingerprint size={18} />}
            >
              Accept & Sign Digitally
            </GlowButton>

            {negotiationCount < 2 && (
              <GlowButton
                variant="ghost"
                size="md"
                onClick={handleNegotiate}
                disabled={negotiating}
              >
                {negotiating ? 'Architect is adjusting...' : '💬 Negotiate Rate'}
              </GlowButton>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
              padding: '20px 0',
            }}
          >
            {!biometricDone ? (
              <>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    border: '2px solid #06b6d4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)',
                  }}
                >
                  <Fingerprint size={32} color="#06b6d4" />
                </motion.div>
                <span style={{
                  fontSize: '12px',
                  color: '#06b6d4',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  Scanning biometric signature...
                </span>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 10 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px',
                  boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)',
                }}>
                  <Check size={28} color="white" />
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#10b981' }}>
                  Signature Verified ✓
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
