'use client';

import { motion } from 'framer-motion';
import { Terminal, FileText, Zap, Bot, MoreVertical, Plus, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function HeroSection({ onStartChat }: { onStartChat: () => void }) {
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10 w-full">
      {/* Hero Section (Left Column) */}
      <div className="lg:col-span-7 flex flex-col gap-8 relative z-10 pt-10">
        {/* Context Badge */}
        <div className="inline-flex items-center gap-2 bg-[var(--aura-midnight)] border border-[rgba(100,116,139,0.3)] px-3 py-1 self-start">
          <div className="w-1.5 h-1.5 bg-[var(--aura-cyan)] animate-[orbPulse_2s_infinite]"></div>
          <span className="text-[0.6875rem] uppercase text-[var(--aura-cyan)] tracking-widest font-bold">System Active // V.2.4</span>
        </div>

        {/* Main Headline */}
        <div className="flex flex-col gap-4">
          <h1 className="font-syne text-5xl md:text-[80px] font-bold text-[var(--aura-text)] leading-[1.05] tracking-tighter uppercase">
            Intelligent <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--aura-cyan)] to-[var(--aura-electric)] text-shimmer">Capital</span><br/>
            Override
          </h1>
          <p className="text-[var(--aura-muted)] font-inter text-sm md:text-base max-w-xl leading-relaxed mt-4 border-l-2 border-[var(--aura-slate)] pl-4">
            Your loan, decided in 8 minutes. Not by paperwork — by intelligence. AURA integrates deeply with communication nodes to provide real-time assessment and capital override.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <button 
            onClick={onStartChat}
            className="cursor-pointer bg-gradient-to-r from-[var(--aura-cyan)] to-[var(--aura-electric)] text-[#0d1829] font-bold uppercase tracking-widest text-xs px-8 py-4 shadow-[0_0_12px_rgba(6,182,212,0.25)] hover:brightness-110 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] active:scale-[0.97] transition-all flex items-center justify-center gap-2"
          >
            <Terminal size={16} />
            Initialize Terminal
          </button>
          <button 
            onClick={() => router.push('/session')}
            className="cursor-pointer bg-[var(--aura-slate)] text-[var(--aura-text)] font-bold uppercase tracking-widest text-xs px-8 py-4 border border-[rgba(100,116,139,0.3)] hover:border-[var(--aura-cyan)] hover:text-[var(--aura-cyan)] active:scale-[0.97] transition-all flex items-center justify-center gap-2"
          >
            <FileText size={16} />
            Skip to Session
          </button>
        </div>

        {/* Data Modules / Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {/* Stat Module 1 */}
          <div className="bg-[var(--aura-midnight)] p-5 relative overflow-hidden group hover:bg-[var(--aura-navy)] transition-colors">
            <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-[var(--aura-slate)]"></div>
            <div className="flex justify-between items-start mb-4">
              <span className="text-[0.6875rem] uppercase text-[var(--aura-muted)] tracking-widest font-mono">Processing</span>
              <Zap className="text-[var(--aura-cyan)] w-4 h-4" />
            </div>
            <div className="text-3xl font-syne font-bold text-[var(--aura-text)] mb-1">0.4ms</div>
            <div className="text-xs text-[var(--aura-cyan)] opacity-70 font-mono">LATENCY_AVERAGE</div>
            
            {/* Decorative chart */}
            <div className="mt-4 h-8 flex items-end gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
              <div className="w-full bg-[var(--aura-cyan)] opacity-20 h-1/3"></div>
              <div className="w-full bg-[var(--aura-cyan)] opacity-40 h-2/3"></div>
              <div className="w-full bg-[var(--aura-cyan)] opacity-60 h-1/2"></div>
              <div className="w-full bg-[var(--aura-cyan)] opacity-30 h-3/4"></div>
              <div className="w-full bg-[var(--aura-cyan)] h-full"></div>
            </div>
          </div>

          {/* Stat Module 2 */}
          <div className="bg-[var(--aura-midnight)] p-5 relative overflow-hidden group hover:bg-[var(--aura-navy)] transition-colors">
            <div className="absolute top-0 left-0 w-8 h-8 border-r border-b border-[var(--aura-slate)]"></div>
            <div className="flex justify-between items-start mb-4">
              <span className="text-[0.6875rem] uppercase text-[var(--aura-muted)] tracking-widest font-mono">Active Nodes</span>
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-[var(--aura-cyan)] animate-pulse"></div>
                <div className="w-1 h-1 bg-[var(--aura-cyan)] animate-pulse delay-75"></div>
                <div className="w-1 h-1 bg-[var(--aura-slate)]"></div>
              </div>
            </div>
            <div className="text-3xl font-syne font-bold text-[var(--aura-text)] mb-1">2,491</div>
            <div className="text-xs text-[var(--aura-cyan)] opacity-70 font-mono">GLOBAL_CONNECTIONS</div>
            <div className="w-full h-1 bg-[var(--aura-slate)] mt-6 relative">
              <div className="absolute left-0 top-0 h-full bg-[var(--aura-cyan)] w-[85%]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (Visuals & Integrations) */}
      <div className="lg:col-span-5 relative h-[600px] flex items-center justify-center">
        {/* Abstract Background Element */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none">
          <div className="w-96 h-96 border border-[var(--aura-cyan)] rounded-full animate-[spin_60s_linear_infinite]"></div>
          <div className="w-80 h-80 border border-[var(--aura-cyan)] rounded-full absolute border-dashed animate-[spin_40s_linear_infinite_reverse]"></div>
        </div>

        {/* WhatsApp Interface Mockup (Kinetic Glass) */}
        <div className="relative z-10 w-full max-w-sm glass border-l-4 border-[var(--aura-cyan)] p-1 shadow-2xl flex flex-col h-[500px]"
             style={{ backgroundImage: 'linear-gradient(to bottom, transparent, transparent 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2))', backgroundSize: '100% 4px' }}>
          
          {/* Chat Header */}
          <div className="bg-[var(--aura-slate)] p-3 flex items-center gap-3 border-b border-[rgba(100,116,139,0.3)]">
            <div className="w-10 h-10 bg-[var(--aura-navy)] overflow-hidden border border-[rgba(6,182,212,0.3)] flex items-center justify-center">
              <Bot className="text-[var(--aura-cyan)]" size={20} />
            </div>
            <div>
              <div className="text-sm font-bold text-[var(--aura-text)] uppercase tracking-wider font-syne">AURA Assistant</div>
              <div className="text-[0.6875rem] text-[var(--aura-cyan)] flex items-center gap-1 font-mono">
                <div className="w-1.5 h-1.5 bg-[var(--aura-cyan)] animate-[orbPulse_2s_infinite]"></div> Online
              </div>
            </div>
            <MoreVertical className="text-[var(--aura-muted)] ml-auto" size={18} />
          </div>

          {/* Chat Body */}
          <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-4 text-xs font-mono">
            {/* System Message */}
            <div className="text-center text-[0.65rem] text-[var(--aura-muted)] opacity-50 uppercase tracking-widest my-2">
              Encryption Active // E2E
            </div>

            {/* User Msg */}
            <div className="self-end bg-[var(--aura-navy)] text-[var(--aura-text)] p-3 max-w-[85%] border-r-2 border-[rgba(100,116,139,0.3)]">
              Analyze capital risk for my application.
              <div className="text-[0.6rem] text-[var(--aura-muted)] mt-1 text-right">14:02</div>
            </div>

            {/* Bot Msg */}
            <div className="self-start bg-[rgba(6,182,212,0.1)] text-[var(--aura-text)] p-3 max-w-[90%] border-l-2 border-[var(--aura-cyan)] shadow-[0_0_12px_rgba(6,182,212,0.15)]">
              <span className="text-[var(--aura-cyan)] font-bold mb-1 block">&gt;&gt; EXECUTING_QUERY...</span>
              Verifying financial trajectory and behavioral vectors across 6 parallel nodes.
              <br/><br/>
              Probability of approval latency: <span className="text-[#ef4444] font-bold">&lt; 1.2%</span>
              <br/>
              Recommended action: <span className="text-[var(--aura-cyan)] font-bold">Initiate Video KYC</span>
              <div className="mt-3 flex gap-2">
                <button 
                  onClick={() => router.push('/session')} 
                  className="bg-[var(--aura-slate)] px-2 py-1 text-[0.65rem] hover:bg-[rgba(6,182,212,0.2)] transition-colors uppercase border border-[rgba(100,116,139,0.5)]"
                >
                  Execute
                </button>
                <button className="bg-[var(--aura-slate)] px-2 py-1 text-[0.65rem] hover:bg-[rgba(6,182,212,0.2)] transition-colors uppercase border border-[rgba(100,116,139,0.5)]">
                  Details
                </button>
              </div>
              <div className="text-[0.6rem] text-[var(--aura-muted)] mt-1 text-right">14:03</div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="bg-[var(--aura-midnight)] p-3 flex items-center gap-2 border-t border-[rgba(100,116,139,0.3)]">
            <Plus className="text-[var(--aura-muted)] w-4 h-4 p-0.5" />
            <div className="flex-grow bg-[var(--aura-navy)] border-b border-[rgba(100,116,139,0.5)] px-3 py-2 text-xs text-[var(--aura-text)] focus-within:border-[var(--aura-cyan)] transition-colors flex items-center font-mono">
              <span className="opacity-50">Enter command...</span>
              <span className="w-1.5 h-3 bg-[var(--aura-cyan)] ml-1 animate-pulse border-none"></span>
            </div>
            <button className="bg-[rgba(6,182,212,0.1)] text-[var(--aura-cyan)] p-2 hover:bg-[var(--aura-cyan)] hover:text-white transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Floating Data points */}
        <div className="absolute top-20 -left-10 bg-[var(--aura-slate)] border border-[rgba(100,116,139,0.3)] p-2 text-[0.65rem] text-[var(--aura-cyan)] hidden md:block font-mono">
          SYS.INTEGRATION: OK
        </div>
        <div className="absolute bottom-20 -right-4 bg-[var(--aura-slate)] border border-[rgba(100,116,139,0.3)] p-2 text-[0.65rem] text-[var(--aura-muted)] hidden md:block backdrop-blur-sm font-mono">
          LAT: 40.7128N, LNG: 74.006W
        </div>
      </div>
    </div>
  );
}
