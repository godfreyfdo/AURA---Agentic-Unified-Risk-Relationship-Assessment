'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Check, CheckCheck } from 'lucide-react';

interface Message {
  id: number;
  type: 'bot' | 'user' | 'typing' | 'button';
  text?: string;
  buttons?: string[];
  time: string;
}

const now = () => {
  const d = new Date();
  return `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${d.getHours() >= 12 ? 'PM' : 'AM'}`;
};

const FLOW: Array<{ type: 'bot' | 'button'; text?: string; buttons?: string[]; delay: number }> = [
  { type: 'bot', text: "👋 Welcome to Poonawalla Fincorp!\n\nI'm your AURA assistant. I can help you get a personal or business loan approved in under 8 minutes — right from this chat.", delay: 800 },
  { type: 'button', buttons: ['💰 Start My Loan', '📋 Check Eligibility', '❓ How It Works'], delay: 600 },
  { type: 'bot', text: "Great choice! Let's get started.\n\nHow much are you looking to borrow?", delay: 1200 },
  { type: 'button', buttons: ['₹5 Lakhs', '₹10 Lakhs', '₹15 Lakhs', '₹25 Lakhs'], delay: 500 },
  { type: 'bot', text: "₹15 Lakhs — perfect. And what's the primary purpose?", delay: 1000 },
  { type: 'button', buttons: ['🏠 Home Renovation', '💼 Business Expansion', '🎓 Education', '🏥 Medical'], delay: 500 },
  { type: 'bot', text: "Business expansion — excellent!\n\nNow I'll need to verify your identity via a quick video session. Do you have your PAN or Aadhaar handy?", delay: 1200 },
  { type: 'button', buttons: ['✅ Yes, Ready!', '📱 Need a Moment'], delay: 500 },
  { type: 'bot', text: "🔗 Your secure AURA session is ready!\n\nClick below to start your 8-minute AI-powered verification. A live AI agent will guide you through everything.\n\n🔒 End-to-end encrypted • RBI compliant", delay: 1500 },
];

interface WhatsAppPanelProps {
  onComplete: () => void;
}

export default function WhatsAppPanel({ onComplete }: WhatsAppPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [flowIndex, setFlowIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showLink, setShowLink] = useState(false);

  const addMessage = useCallback((msg: Omit<Message, 'id' | 'time'>) => {
    setMessages((prev) => [...prev, { ...msg, id: prev.length, time: now() }]);
  }, []);

  // Auto-advance bot messages
  useEffect(() => {
    if (flowIndex >= FLOW.length) {
      setTimeout(() => setShowLink(true), 1000);
      return;
    }

    const step = FLOW[flowIndex];
    const timer = setTimeout(() => {
      if (step.type === 'bot') {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          addMessage({ type: 'bot', text: step.text });
          setFlowIndex((i) => i + 1);
        }, 1200);
      } else if (step.type === 'button') {
        addMessage({ type: 'button', buttons: step.buttons });
        // Don't auto-advance buttons, wait for click
      }
    }, step.delay);

    return () => clearTimeout(timer);
  }, [flowIndex, addMessage]);

  const handleButtonClick = (text: string) => {
    addMessage({ type: 'user', text });
    // Remove the button message
    setMessages((prev) => prev.filter((m) => m.type !== 'button'));
    setFlowIndex((i) => i + 1);
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '380px',
      height: '600px',
      borderRadius: '20px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      background: '#0b141a',
      border: '1px solid rgba(59, 130, 246, 0.15)',
      boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(6, 182, 212, 0.05)',
    }}>
      {/* Header */}
      <div style={{
        background: '#1f2c33',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00b4d8, #023e73)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          fontWeight: 700,
          color: 'white',
        }}>
          P
        </div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 600, color: '#e2e8f0' }}>
            Poonawalla Fincorp
          </div>
          <div style={{ fontSize: '11px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
            AURA Agent Online
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}>
        <AnimatePresence>
          {messages.map((msg) => {
            if (msg.type === 'bot') {
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  style={{ alignSelf: 'flex-start', maxWidth: '85%' }}
                >
                  <div className="wa-bubble wa-bubble-bot">
                    <div style={{ whiteSpace: 'pre-line', fontSize: '13px', color: '#e2e8f0' }}>
                      {msg.text}
                    </div>
                    <div style={{
                      fontSize: '10px',
                      color: '#64748b',
                      textAlign: 'right',
                      marginTop: '4px',
                    }}>
                      {msg.time}
                    </div>
                  </div>
                </motion.div>
              );
            }

            if (msg.type === 'user') {
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  style={{ alignSelf: 'flex-end', maxWidth: '85%' }}
                >
                  <div className="wa-bubble wa-bubble-user">
                    <div style={{ fontSize: '13px', color: '#e2e8f0' }}>{msg.text}</div>
                    <div style={{
                      fontSize: '10px',
                      color: 'rgba(255,255,255,0.5)',
                      textAlign: 'right',
                      marginTop: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '4px',
                    }}>
                      {msg.time}
                      <CheckCheck size={14} color="#53bdeb" />
                    </div>
                  </div>
                </motion.div>
              );
            }

            if (msg.type === 'button') {
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    alignSelf: 'flex-start',
                    maxWidth: '90%',
                  }}
                >
                  {msg.buttons?.map((btn) => (
                    <motion.button
                      key={btn}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleButtonClick(btn)}
                      style={{
                        background: 'rgba(0, 180, 216, 0.1)',
                        border: '1px solid rgba(0, 180, 216, 0.3)',
                        borderRadius: '20px',
                        padding: '8px 16px',
                        fontSize: '12px',
                        color: '#00b4d8',
                        cursor: 'pointer',
                        fontFamily: "'Inter', sans-serif",
                        transition: 'all 0.2s',
                      }}
                    >
                      {btn}
                    </motion.button>
                  ))}
                </motion.div>
              );
            }

            return null;
          })}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ alignSelf: 'flex-start' }}
          >
            <div className="wa-bubble wa-bubble-bot" style={{
              display: 'flex',
              gap: '4px',
              padding: '14px 20px',
            }}>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: '#64748b',
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Link */}
        {showLink && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            style={{ alignSelf: 'flex-start', maxWidth: '90%', marginTop: '8px' }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onComplete}
              style={{
                background: 'linear-gradient(135deg, #1e40af, #06b6d4)',
                border: 'none',
                borderRadius: '14px',
                padding: '16px 24px',
                color: 'white',
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
                fontFamily: "'Inter', sans-serif",
                boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)',
              }}
            >
              <div style={{ fontSize: '11px', opacity: 0.8, marginBottom: '4px' }}>🚀 SECURE AURA SESSION</div>
              <div style={{ fontSize: '15px', fontWeight: 700 }}>Enter Your Video Verification →</div>
              <div style={{ fontSize: '11px', opacity: 0.7, marginTop: '6px' }}>
                aura.poonawallafincorp.com/session/a8f2...
              </div>
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Input Bar */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: '#1f2c33',
      }}>
        <div style={{
          flex: 1,
          background: '#2a3942',
          borderRadius: '22px',
          padding: '10px 16px',
          fontSize: '13px',
          color: '#64748b',
        }}>
          Type a message...
        </div>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: '#00a884',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Send size={16} color="white" />
        </div>
      </div>
    </div>
  );
}
