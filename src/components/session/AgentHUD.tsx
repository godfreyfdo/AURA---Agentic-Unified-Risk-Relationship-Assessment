'use client';

import { motion } from 'framer-motion';
import AgentBadge from '@/components/shared/AgentBadge';
import { useSessionStore } from '@/lib/session-state';

export default function AgentHUD() {
  const agents = useSessionStore((s) => s.agents);
  const phase = useSessionStore((s) => s.phase);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '12px',
      }}
    >
      {/* Title */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '4px',
        padding: '0 4px',
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            border: '2px solid #06b6d4',
            borderTopColor: 'transparent',
          }}
        />
        <span style={{
          fontSize: '11px',
          fontWeight: 700,
          color: '#06b6d4',
          letterSpacing: '0.1em',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          MAESTRO ORCHESTRATOR
        </span>
      </div>

      {/* Agent list */}
      {agents.map((agent) => (
        <AgentBadge
          key={agent.id}
          name={agent.name}
          icon={agent.icon}
          status={agent.status}
          message={agent.message}
          confidence={agent.confidence}
        />
      ))}

      {/* Phase indicator */}
      <div style={{
        marginTop: '12px',
        padding: '10px 14px',
        borderRadius: '10px',
        background: 'rgba(6, 182, 212, 0.08)',
        border: '1px solid rgba(6, 182, 212, 0.15)',
        fontSize: '11px',
        color: '#64748b',
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        <div style={{ color: '#06b6d4', fontWeight: 600, marginBottom: '4px' }}>
          CURRENT PHASE
        </div>
        <div style={{ color: '#e2e8f0', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase' }}>
          {phase === 'idle' ? 'Initializing...' : phase}
        </div>
      </div>
    </motion.div>
  );
}
