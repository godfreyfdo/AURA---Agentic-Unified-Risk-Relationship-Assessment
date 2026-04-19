'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'gold' | 'success' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

const variants = {
  primary: {
    bg: 'linear-gradient(135deg, #1e40af, #3b82f6)',
    glow: 'rgba(59, 130, 246, 0.4)',
    hoverGlow: 'rgba(59, 130, 246, 0.6)',
  },
  gold: {
    bg: 'linear-gradient(135deg, #b45309, #f59e0b)',
    glow: 'rgba(245, 158, 11, 0.4)',
    hoverGlow: 'rgba(245, 158, 11, 0.6)',
  },
  success: {
    bg: 'linear-gradient(135deg, #047857, #10b981)',
    glow: 'rgba(16, 185, 129, 0.4)',
    hoverGlow: 'rgba(16, 185, 129, 0.6)',
  },
  ghost: {
    bg: 'transparent',
    glow: 'rgba(59, 130, 246, 0.1)',
    hoverGlow: 'rgba(59, 130, 246, 0.2)',
  },
};

const sizes = {
  sm: { padding: '8px 20px', fontSize: '13px' },
  md: { padding: '12px 32px', fontSize: '15px' },
  lg: { padding: '16px 40px', fontSize: '17px' },
};

export default function GlowButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  icon,
}: GlowButtonProps) {
  const v = variants[variant];
  const s = sizes[size];

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      onClick={disabled ? undefined : onClick}
      className={className}
      style={{
        background: v.bg,
        padding: s.padding,
        fontSize: s.fontSize,
        fontWeight: 600,
        fontFamily: "'Inter', sans-serif",
        color: variant === 'ghost' ? '#e2e8f0' : '#ffffff',
        border: variant === 'ghost' ? '1px solid rgba(59, 130, 246, 0.3)' : 'none',
        borderRadius: '12px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        boxShadow: `0 0 20px ${v.glow}, 0 4px 15px rgba(0,0,0,0.3)`,
        transition: 'all 0.3s ease',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        letterSpacing: '0.02em',
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          (e.currentTarget as HTMLElement).style.boxShadow =
            `0 0 30px ${v.hoverGlow}, 0 4px 20px rgba(0,0,0,0.4)`;
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          `0 0 20px ${v.glow}, 0 4px 15px rgba(0,0,0,0.3)`;
      }}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </motion.button>
  );
}
