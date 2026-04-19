'use client';

import { motion } from 'framer-motion';

interface AgentBadgeProps {
  name: string;
  icon: string;
  status: 'idle' | 'active' | 'complete' | 'warning';
  message: string;
  confidence?: number;
}

const statusColors = {
  idle: { bg: 'rgba(100, 116, 139, 0.15)', border: 'rgba(100, 116, 139, 0.3)', dot: '#64748b' },
  active: { bg: 'rgba(59, 130, 246, 0.15)', border: 'rgba(59, 130, 246, 0.4)', dot: '#3b82f6' },
  complete: { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.4)', dot: '#10b981' },
  warning: { bg: 'rgba(249, 115, 22, 0.15)', border: 'rgba(249, 115, 22, 0.4)', dot: '#f97316' },
};

export default function AgentBadge({ name, icon, status, message, confidence }: AgentBadgeProps) {
  const colors = statusColors[status];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      style={{
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        borderRadius: '12px',
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        minWidth: '220px',
      }}
    >
      {/* Status dot */}
      <div style={{ position: 'relative' }}>
        <span style={{ fontSize: '20px' }}>{icon}</span>
        <motion.div
          animate={status === 'active' ? { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: -2,
            right: -2,
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: colors.dot,
          }}
        />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: '12px',
          fontWeight: 600,
          color: '#e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span>{name}</span>
          {confidence !== undefined && confidence > 0 && (
            <span style={{
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              color: colors.dot,
            }}>
              {confidence}%
            </span>
          )}
        </div>
        <div style={{
          fontSize: '11px',
          color: '#64748b',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {message}
        </div>
      </div>
    </motion.div>
  );
}
