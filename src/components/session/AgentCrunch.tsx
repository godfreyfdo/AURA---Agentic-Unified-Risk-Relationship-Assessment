'use client';

import { motion } from 'framer-motion';
import { AGENTS } from '@/lib/agents';
import { useSessionStore } from '@/lib/session-state';

export default function AgentCrunch() {
  const agents = useSessionStore((s) => s.agents);
  const btsScore = useSessionStore((s) => s.btsScore);
  const cibilScore = useSessionStore((s) => s.cibilScore);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        position: 'relative',
      }}
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          textAlign: 'center',
          marginBottom: '40px',
        }}
      >
        <h3 style={{
          fontSize: '18px',
          fontWeight: 700,
          color: '#e2e8f0',
          marginBottom: '8px',
        }}>
          Agents Processing
        </h3>
        <p style={{
          fontSize: '12px',
          color: '#64748b',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          Synthesizing 6-dimensional risk profile...
        </p>
      </motion.div>

      {/* Orbital visualization */}
      <div style={{
        position: 'relative',
        width: '280px',
        height: '280px',
      }}>
        {/* Orbit rings */}
        {[100, 130].map((r, i) => (
          <motion.div
            key={r}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 12 + i * 4, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: r * 2,
              height: r * 2,
              marginTop: -r,
              marginLeft: -r,
              borderRadius: '50%',
              border: '1px solid rgba(6, 182, 212, 0.1)',
            }}
          />
        ))}

        {/* Center orb */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, #06b6d4, #1e40af, #040812)',
            boxShadow: '0 0 40px rgba(6, 182, 212, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{
            fontSize: '10px',
            fontWeight: 800,
            color: 'white',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            BTS
          </span>
        </motion.div>

        {/* Agent nodes */}
        {AGENTS.map((agent, i) => {
          const angle = (i / AGENTS.length) * Math.PI * 2 - Math.PI / 2;
          const radius = 110;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const agentState = agents.find((a) => a.id === agent.id);

          return (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, type: 'spring' }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              }}
            >
              {/* Connection line to center */}
              <svg
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: '1px',
                  height: '1px',
                  overflow: 'visible',
                  zIndex: -1,
                }}
              >
                <motion.line
                  x1="0"
                  y1="0"
                  x2={-x}
                  y2={-y}
                  stroke={agent.color}
                  strokeOpacity={0.2}
                  strokeWidth={1}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: i * 0.2 + 0.3, duration: 0.5 }}
                />
              </svg>

              <motion.div
                animate={{
                  boxShadow: [
                    `0 0 10px ${agent.color}30`,
                    `0 0 25px ${agent.color}50`,
                    `0 0 10px ${agent.color}30`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: `${agent.color}15`,
                  border: `1px solid ${agent.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                }}
              >
                <span style={{ fontSize: '18px' }}>{agent.icon}</span>
              </motion.div>

              <div style={{
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                marginTop: '4px',
                fontSize: '9px',
                fontWeight: 600,
                color: agent.color,
                fontFamily: "'JetBrains Mono', monospace",
                whiteSpace: 'nowrap',
              }}>
                {agent.name}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Data flowing indicators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        style={{
          marginTop: '40px',
          display: 'flex',
          gap: '24px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {[
          { label: 'BTS Score', value: btsScore, color: '#06b6d4' },
          { label: 'CIBIL', value: cibilScore || 720, color: '#10b981' },
          { label: 'Doc Score', value: 95, color: '#3b82f6' },
        ].map((item) => (
          <div key={item.label} style={{
            textAlign: 'center',
            padding: '8px 16px',
            borderRadius: '10px',
            background: `${item.color}10`,
            border: `1px solid ${item.color}20`,
          }}>
            <div style={{
              fontSize: '9px',
              color: '#64748b',
              fontFamily: "'JetBrains Mono', monospace",
              marginBottom: '4px',
            }}>
              {item.label}
            </div>
            <motion.div
              key={item.value}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              style={{
                fontSize: '20px',
                fontWeight: 800,
                color: item.color,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {item.value}
            </motion.div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
