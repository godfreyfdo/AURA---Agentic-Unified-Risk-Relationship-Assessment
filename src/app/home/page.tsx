'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ParticleField from '@/components/shared/ParticleField';
import HeroSection from '@/components/landing/HeroSection';
import FeatureGrid from '@/components/landing/FeatureGrid';
import { Menu, Globe, Share2, Code } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStartChat = () => {
    router.push('/campaign?source=home-cta&channel=web');
  };

  return (
    <main className="min-h-screen flex flex-col antialiased"
          style={{ background: 'var(--aura-void)' }}>
      <ParticleField />

      {/* Animated Header */}
      <header className="fixed top-4 w-full z-50 flex justify-center transition-all duration-500">
        <div className={`flex items-center justify-between px-6 py-3 backdrop-blur-xl rounded-full transition-all duration-500 ${scrolled ? 'w-[60px] cursor-pointer p-2' : 'w-[90%] max-w-4xl'}`}
             style={{
               background: 'rgba(13,24,41,0.6)',
               border: '1px solid rgba(100,116,139,0.3)',
               boxShadow: '0 0 20px rgba(6,182,212,0.05)',
             }}>
          
          {/* Logo */}
          {!scrolled && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-syne font-bold text-white text-xs"
                   style={{ background: 'linear-gradient(135deg, var(--aura-cyan), var(--aura-blue))' }}>
                P
              </div>
              <span className="font-syne font-bold tracking-widest uppercase"
                    style={{ color: 'var(--aura-cyan)' }}>AURA</span>
            </div>
          )}

          {/* Links */}
          {!scrolled && (
            <nav className="hidden md:flex gap-8 font-mono text-xs tracking-widest uppercase">
              <a href="/home" className="relative group transition-colors"
                 style={{ color: 'var(--aura-text)' }}
                 onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--aura-cyan)')}
                 onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--aura-text)')}>
                Home
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 transition-all group-hover:w-full"
                      style={{ background: 'var(--aura-cyan)' }} />
              </a>
              <a href="#agents" className="relative group transition-colors"
                 style={{ color: 'var(--aura-muted)' }}
                 onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--aura-cyan)')}
                 onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--aura-muted)')}>
                Agents
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 transition-all group-hover:w-full"
                      style={{ background: 'var(--aura-cyan)' }} />
              </a>
              <a href="/session" className="relative group transition-colors"
                 style={{ color: 'var(--aura-muted)' }}
                 onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--aura-cyan)')}
                 onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--aura-muted)')}>
                Session
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 transition-all group-hover:w-full"
                      style={{ background: 'var(--aura-cyan)' }} />
              </a>
            </nav>
          )}

          {/* Init Button */}
          {!scrolled && (
            <button
              onClick={() => router.push('/campaign?source=home-init&channel=web')}
              className="text-xs font-bold tracking-widest uppercase transition-colors rounded-full px-4 py-1.5"
              style={{
                background: 'rgba(6,182,212,0.1)',
                color: 'var(--aura-cyan)',
                border: '1px solid rgba(6,182,212,0.3)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(6,182,212,0.2)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(6,182,212,0.1)')}
            >
              Init
            </button>
          )}
          
          {/* Menu icon only visible when scrolled */}
          {scrolled && (
            <Menu className="w-5 h-5 mx-auto" style={{ color: 'var(--aura-cyan)' }} />
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-grow pt-32 pb-12 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-24 relative z-10">
        <HeroSection onStartChat={handleStartChat} />
        <div id="agents">
          <FeatureGrid />
        </div>
      </div>

      {/* Spacer between content and footer */}
      <div className="h-32" />

      {/* Footer */}
      <footer className="pt-16 flex flex-col relative overflow-hidden z-10"
              style={{
                background: 'var(--aura-midnight)',
                borderTop: '1px solid rgba(100,116,139,0.3)',
              }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 relative z-10">
          
          {/* Brand Section */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center font-syne font-bold text-xs"
                   style={{
                     background: 'rgba(6,182,212,0.1)',
                     border: '1px solid rgba(6,182,212,0.3)',
                     color: 'var(--aura-cyan)',
                   }}>
                P
              </div>
              <span className="font-syne font-bold text-xl tracking-widest uppercase"
                    style={{ color: 'var(--aura-cyan)' }}>POONAWALLA</span>
            </div>
            <p className="text-xs font-inter leading-relaxed" style={{ color: 'var(--aura-muted)' }}>
              Empowering next-generation financial systems with autonomous neural networks.
            </p>
            <div className="flex gap-4 mt-2">
              {[Globe, Share2, Code].map((Icon, i) => (
                <a key={i} href="#"
                   className="w-8 h-8 flex items-center justify-center transition-colors"
                   style={{
                     background: 'var(--aura-navy)',
                     border: '1px solid rgba(100,116,139,0.3)',
                     color: 'var(--aura-muted)',
                   }}
                   onMouseEnter={(e) => {
                     e.currentTarget.style.color = 'var(--aura-cyan)';
                     e.currentTarget.style.borderColor = 'rgba(6,182,212,0.5)';
                   }}
                   onMouseLeave={(e) => {
                     e.currentTarget.style.color = 'var(--aura-muted)';
                     e.currentTarget.style.borderColor = 'rgba(100,116,139,0.3)';
                   }}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Section 1 */}
          <div className="flex flex-col gap-6">
            <h4 className="font-syne font-bold text-sm uppercase tracking-widest"
                style={{ color: 'var(--aura-text)' }}>About Us</h4>
            <ul className="flex flex-col gap-3 text-xs font-inter" style={{ color: 'var(--aura-muted)' }}>
              {['Company Info', 'Careers', 'Press', 'Blog'].map((item) => (
                <li key={item}>
                  <a href="#" className="flex items-center gap-2 group transition-colors"
                     onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--aura-cyan)')}
                     onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--aura-muted)')}>
                    <span className="w-1 h-1 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"
                          style={{ background: 'var(--aura-cyan)' }} />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Section 2 */}
          <div className="flex flex-col gap-6">
            <h4 className="font-syne font-bold text-sm uppercase tracking-widest"
                style={{ color: 'var(--aura-text)' }}>Helpful Links</h4>
            <ul className="flex flex-col gap-3 text-xs font-inter" style={{ color: 'var(--aura-muted)' }}>
              {['Documentation', 'Support Center', 'Terms of Service', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="flex items-center gap-2 group transition-colors"
                     onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--aura-cyan)')}
                     onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--aura-muted)')}>
                    <span className="w-1 h-1 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"
                          style={{ background: 'var(--aura-cyan)' }} />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col gap-6">
            <h4 className="font-syne font-bold text-sm uppercase tracking-widest"
                style={{ color: 'var(--aura-text)' }}>Contact Us</h4>
            <ul className="flex flex-col gap-4 text-xs font-inter" style={{ color: 'var(--aura-muted)' }}>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--aura-cyan)' }}>@</span>
                <span>sys.admin@poonawalla.fincorp</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: 'var(--aura-cyan)' }}>#</span>
                <span>+91 (800) 555-0199</span>
              </li>
            </ul>
          </div>
        </div>

        {/* TextHoverEffect */}
        <div className="relative h-40 md:h-80 w-full flex items-center justify-center overflow-hidden group"
             style={{
               background: 'var(--aura-void)',
               borderTop: '1px solid rgba(100,116,139,0.3)',
             }}>
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
               style={{ background: 'radial-gradient(circle at center, rgba(6,182,212,0.15) 0%, transparent 70%)' }} />
          <div className="text-[12vw] font-black uppercase text-transparent bg-clip-text relative z-10 transition-all duration-500 font-syne select-none"
               style={{ WebkitTextStroke: '1px rgba(100,116,139,0.2)' }}>
            AURA
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="w-full py-4 relative z-10"
             style={{
               background: '#021016',
               borderTop: '1px solid rgba(100,116,139,0.3)',
             }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-widest"
               style={{ color: 'var(--aura-muted)' }}>
            <span>© 2026 POONAWALLA FINCORP. ALL RIGHTS RESERVED. RBI COMPLIANCE: CATEGORY A NBFC</span>
            <div className="flex gap-4">
              <a href="#" className="transition-colors"
                 onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--aura-cyan)')}
                 onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--aura-muted)')}>System_Status</a>
              <a href="#" className="transition-colors"
                 onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--aura-cyan)')}
                 onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--aura-muted)')}>API_Docs</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
