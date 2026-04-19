'use client';

import { useState } from 'react';
import { User, KeyRound, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';

export default function LoginPage() {
  const [operatorId, setOperatorId] = useState('');
  const [accessKey, setAccessKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [maintainLink, setMaintainLink] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (loading) return;

    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    if (typeof window !== 'undefined') {
      window.location.assign('/campaign?source=direct&channel=secure-node');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
         style={{ background: 'var(--aura-void)' }}>

      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px]"
             style={{ background: 'rgba(6, 182, 212, 0.05)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[100px]"
             style={{ background: 'rgba(30, 64, 175, 0.05)' }} />
        {/* Grid overlay */}
        <div className="absolute inset-0"
             style={{
               backgroundImage: 'linear-gradient(rgba(19,30,51,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(19,30,51,0.03) 1px, transparent 1px)',
               backgroundSize: '40px 40px'
             }} />
      </div>

      {/* Login Container */}
      <main className="relative z-10 w-full max-w-md p-8 md:p-12 flex flex-col gap-8"
            style={{
              background: 'rgba(19, 30, 51, 0.4)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(100, 116, 139, 0.15)',
              boxShadow: '0 0 30px rgba(6, 182, 212, 0.05)'
            }}>

        {/* Header */}
        <header className="flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 flex items-center justify-center"
               style={{
                 background: 'var(--aura-slate)',
                 border: '1px solid rgba(100, 116, 139, 0.3)',
                 boxShadow: '0 0 15px rgba(6, 182, 212, 0.1)'
               }}>
            <div className="text-4xl font-syne font-bold"
                 style={{
                   color: 'var(--aura-cyan)',
                   filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.5))'
                 }}>
              P
            </div>
          </div>
          <div>
            <h1 className="font-syne text-3xl font-bold tracking-tighter uppercase"
                style={{
                  color: 'var(--aura-cyan)',
                  filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.3))'
                }}>
              AURA.OS
            </h1>
            <p className="font-mono text-xs tracking-[0.2em] mt-2 uppercase"
               style={{ color: 'var(--aura-muted)' }}>
              Secure Node Authentication
            </p>
          </div>
        </header>

        {/* Form */}
        <form
          className="flex flex-col gap-6"
          onSubmit={async (e) => {
            e.preventDefault();
            await handleLogin();
          }}
        >
          {/* Username Input */}
          <div className="flex flex-col gap-2 group">
            <label className="font-mono text-[0.6875rem] uppercase tracking-widest flex items-center gap-2"
                   style={{ color: 'var(--aura-cyan)' }}
                   htmlFor="username">
              <span className="w-1.5 h-1.5 block" style={{ background: 'var(--aura-cyan)' }} />
              Operator ID
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                    style={{ color: 'var(--aura-muted)' }} />
              <input
                id="username"
                type="text"
                value={operatorId}
                onChange={(e) => setOperatorId(e.target.value)}
                placeholder="Enter Operator ID..."
                className="w-full border-0 border-b font-mono text-sm py-3 pl-10 pr-4 transition-colors outline-none"
                style={{
                  background: '#021016',
                  borderColor: 'rgba(100, 116, 139, 0.3)',
                  color: 'var(--aura-text)',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--aura-cyan)';
                  e.target.style.background = 'var(--aura-midnight)';
                  e.target.style.boxShadow = '0 2px 10px rgba(6,182,212,0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(100, 116, 139, 0.3)';
                  e.target.style.background = '#021016';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-2 group">
            <label className="font-mono text-[0.6875rem] uppercase tracking-widest flex items-center gap-2"
                   style={{ color: 'var(--aura-cyan)' }}
                   htmlFor="password">
              <span className="w-1.5 h-1.5 block" style={{ background: 'var(--aura-cyan)' }} />
              Access Key
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                        style={{ color: 'var(--aura-muted)' }} />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="••••••••••••"
                className="w-full border-0 border-b font-mono text-sm py-3 pl-10 pr-10 transition-colors outline-none"
                style={{
                  background: '#021016',
                  borderColor: 'rgba(100, 116, 139, 0.3)',
                  color: 'var(--aura-text)',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--aura-cyan)';
                  e.target.style.background = 'var(--aura-midnight)';
                  e.target.style.boxShadow = '0 2px 10px rgba(6,182,212,0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(100, 116, 139, 0.3)';
                  e.target.style.background = '#021016';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:brightness-150"
                style={{ color: 'var(--aura-muted)' }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Options */}
          <div className="flex items-center justify-between mt-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={maintainLink}
                  onChange={() => setMaintainLink(!maintainLink)}
                  className="appearance-none w-4 h-4 transition-colors border cursor-pointer"
                  style={{
                    background: maintainLink ? 'var(--aura-cyan)' : 'var(--aura-slate)',
                    borderColor: maintainLink ? 'var(--aura-cyan)' : 'rgba(100,116,139,0.3)',
                  }}
                />
              </div>
              <span className="font-mono text-[0.6875rem] uppercase tracking-wider group-hover:text-[var(--aura-cyan)] transition-colors"
                    style={{ color: 'var(--aura-muted)' }}>
                Maintain Link
              </span>
            </label>
            <a href="#" className="font-mono text-[0.6875rem] uppercase tracking-wider transition-colors hover:brightness-125"
               style={{
                 color: 'var(--aura-cyan)',
                 filter: 'drop-shadow(0 0 4px rgba(6,182,212,0.3))'
               }}>
              Reset Key?
            </a>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full font-syne font-bold text-sm uppercase py-4 tracking-widest hover:brightness-110 transition-all active:scale-[0.98] flex justify-center items-center gap-2 disabled:opacity-60"
              style={{
                background: 'linear-gradient(90deg, var(--aura-cyan), var(--aura-electric))',
                color: '#0d1829',
                boxShadow: loading ? '0 0 25px rgba(6,182,212,0.5)' : '0 0 10px rgba(6,182,212,0.15)',
              }}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0d1829] border-t-transparent rounded-full animate-spin" />
                  Initializing...
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  Initialize Sequence
                </>
              )}
            </button>
            <button
              type="button"
              className="w-full font-mono text-[0.6875rem] uppercase py-3 tracking-widest transition-colors flex justify-center items-center gap-2 group hover:text-[var(--aura-cyan)]"
              style={{
                background: 'var(--aura-slate)',
                color: 'var(--aura-text)',
                border: '1px solid rgba(100,116,139,0.2)',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.borderColor = 'rgba(6,182,212,0.5)';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.borderColor = 'rgba(100,116,139,0.2)';
              }}
            >
              <UserPlus size={14} />
              Request Campaign Invite
            </button>
          </div>
        </form>

        {/* Footer / Status */}
        <footer className="mt-4 pt-6 flex flex-col items-center gap-2"
                style={{ borderTop: '1px solid rgba(100,116,139,0.2)' }}>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 animate-pulse"
                 style={{
                   background: 'var(--aura-cyan)',
                   boxShadow: '0 0 8px rgba(6,182,212,0.8)'
                 }} />
            <span className="font-mono text-[0.6875rem] uppercase tracking-widest"
                  style={{ color: 'var(--aura-muted)' }}>
              Network Status: Nominal
            </span>
          </div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-widest text-center mt-2"
             style={{ color: 'rgba(100,116,139,0.6)' }}>
            v2.0.4-KINETIC | ENCRYPTED CONNECTION
          </p>
        </footer>
      </main>
    </div>
  );
}
