'use client';

import { motion } from 'framer-motion';
import { useSessionStore } from '@/lib/session-state';
import { calculateBTS } from '@/lib/bts-engine';

export default function BTSGauge() {
  const btsScore = useSessionStore((s) => s.btsScore);
  const cibilScore = useSessionStore((s) => s.cibilScore);

  const breakdown = calculateBTS(btsScore, cibilScore || 720);
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (breakdown.total / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        padding: '16px',
        borderRadius: '16px',
        background: 'rgba(13, 24, 41, 0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(59, 130, 246, 0.1)',
      }}
    >
      <div style={{
        fontSize: '10px',
        fontWeight: 700,
        color: '#64748b',
        letterSpacing: '0.1em',
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        BEHAVIORAL TRUST SCORE
      </div>

      {/* SVG Gauge */}
      <div style={{ position: 'relative', width: '110px', height: '110px' }}>
        <svg width="110" height="110" style={{ transform: 'rotate(-90deg)' }}>
          {/* Background circle */}
          <circle
            cx="55"
            cy="55"
            r="45"
            stroke="rgba(100, 116, 139, 0.15)"
            strokeWidth="8"
            fill="none"
          />
          {/* Score arc */}
          <motion.circle
            cx="55"
            cy="55"
            r="45"
            stroke={breakdown.gradeColor}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{
              filter: `drop-shadow(0 0 6px ${breakdown.gradeColor}50)`,
            }}
          />
        </svg>
        {/* Center score */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <motion.span
            key={breakdown.total}
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              fontSize: '28px',
              fontWeight: 800,
              color: breakdown.gradeColor,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {breakdown.total}
          </motion.span>
          <span style={{ fontSize: '9px', color: '#64748b' }}>/ 100</span>
        </div>
      </div>

      {/* Grade badge */}
      <div style={{
        padding: '4px 14px',
        borderRadius: '20px',
        background: `${breakdown.gradeColor}15`,
        border: `1px solid ${breakdown.gradeColor}30`,
        fontSize: '11px',
        fontWeight: 700,
        color: breakdown.gradeColor,
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        {breakdown.grade}
      </div>

      {/* Breakdown */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {[
          { label: 'Behavioral', value: Math.round(breakdown.behavioral), max: 40 },
          { label: 'Bureau', value: Math.round(breakdown.bureau), max: 35 },
          { label: 'Document', value: Math.round(breakdown.document), max: 15 },
          { label: 'Consistency', value: Math.round(breakdown.consistency), max: 10 },
        ].map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontSize: '9px',
              color: '#64748b',
              width: '64px',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              {item.label}
            </span>
            <div style={{
              flex: 1,
              height: '3px',
              background: 'rgba(100, 116, 139, 0.15)',
              borderRadius: '2px',
              overflow: 'hidden',
            }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / item.max) * 100}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: breakdown.gradeColor,
                  borderRadius: '2px',
                }}
              />
            </div>
            <span style={{
              fontSize: '9px',
              color: '#94a3b8',
              fontFamily: "'JetBrains Mono', monospace",
              width: '24px',
              textAlign: 'right',
            }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
