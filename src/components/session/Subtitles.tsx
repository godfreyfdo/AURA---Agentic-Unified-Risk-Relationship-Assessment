'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSessionStore } from '@/lib/session-state';

export default function Subtitles() {
  const messages = useSessionStore((s) => s.messages);
  const lastMessage = messages.length > 0 ? messages[messages.length - 1] : null;

  return (
    <div style={{
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      padding: '0 20px',
    }}>
      <AnimatePresence mode="wait">
        {lastMessage && (
          <motion.div
            key={lastMessage.timestamp}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{
              maxWidth: '700px',
              padding: '10px 20px',
              borderRadius: '12px',
              background: lastMessage.role === 'ai'
                ? 'rgba(4, 8, 18, 0.85)'
                : 'rgba(16, 185, 129, 0.1)',
              backdropFilter: 'blur(10px)',
              border: `1px solid ${lastMessage.role === 'ai'
                ? 'rgba(6, 182, 212, 0.2)'
                : 'rgba(16, 185, 129, 0.2)'}`,
              textAlign: 'center',
            }}
          >
            <span style={{
              fontSize: '10px',
              color: lastMessage.role === 'ai' ? '#06b6d4' : '#10b981',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              marginRight: '8px',
            }}>
              {lastMessage.role === 'ai' ? 'AURA' : 'YOU'}
            </span>
            <span style={{ fontSize: '13px', color: '#e2e8f0', lineHeight: 1.5 }}>
              {lastMessage.text}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
