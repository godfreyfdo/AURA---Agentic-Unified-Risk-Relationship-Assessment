'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function VoiceWaveform({ active = false }: { active?: boolean }) {
  const bars = 32;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        height: '40px',
        padding: '8px 16px',
        borderRadius: '20px',
        background: 'rgba(139, 92, 246, 0.08)',
        border: '1px solid rgba(139, 92, 246, 0.15)',
      }}
    >
      <div style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: active ? '#8b5cf6' : '#64748b',
        marginRight: '8px',
        flexShrink: 0,
      }} />

      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          animate={active ? {
            height: [4, Math.random() * 24 + 4, 4],
          } : { height: 4 }}
          transition={{
            duration: 0.4 + Math.random() * 0.3,
            repeat: active ? Infinity : 0,
            delay: i * 0.03,
            ease: 'easeInOut',
          }}
          style={{
            width: '2px',
            height: '4px',
            background: active
              ? `linear-gradient(180deg, #8b5cf6, #06b6d4)`
              : 'rgba(100, 116, 139, 0.3)',
            borderRadius: '2px',
            transition: 'background 0.3s',
          }}
        />
      ))}

      <span style={{
        marginLeft: '8px',
        fontSize: '10px',
        color: active ? '#8b5cf6' : '#64748b',
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 600,
        flexShrink: 0,
      }}>
        {active ? 'EMPATH.ACTIVE' : 'EMPATH.IDLE'}
      </span>
    </motion.div>
  );
}
