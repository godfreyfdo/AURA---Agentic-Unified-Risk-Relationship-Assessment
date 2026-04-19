'use client';

import { Shield, FileSignature, BrainCircuit, Activity, Lock, Network } from 'lucide-react';

export default function FeatureGrid() {
  const agents = [
    {
      id: 'sentinel',
      title: 'Sentinel',
      icon: <Shield size={24} />,
      status: 'Active',
      desc: 'Perimeter defense and threat detection. Monitors incoming data streams for malicious patterns and unauthorized access attempts.',
      tags: ['Deepfake Detection', 'Intrusion Prev.']
    },
    {
      id: 'scribe',
      title: 'Scribe',
      icon: <FileSignature size={24} />,
      status: 'Active',
      desc: 'Automated ledger and documentation generation. Transcribes communications and formats them into standardized reports.',
      tags: ['NLP Parsing', 'Auto-Formatting']
    },
    {
      id: 'empath',
      title: 'Empath',
      icon: <BrainCircuit size={24} />,
      status: 'Active',
      desc: 'Sentiment analysis and behavioral mapping. Interprets human communication nuances to gauge intent and emotional state.',
      tags: ['3D Face Mapping', 'Tone Analysis']
    },
    {
      id: 'analyst',
      title: 'Analyst',
      icon: <Activity size={24} />,
      status: 'Active',
      desc: 'Quantitative data processing and predictive modeling. Identifies market trends and anomalies with high confidence.',
      tags: ['Pattern Rec.', 'Predictive Math']
    },
    {
      id: 'guardian',
      title: 'Guardian',
      icon: <Lock size={24} />,
      status: 'Standby',
      desc: 'Asset protection and encryption routing. Ensures secure transit of high-value capital and data packets.',
      tags: ['Quantum Encrypt', 'Vault Protocol']
    },
    {
      id: 'architect',
      title: 'Architect',
      icon: <Network size={24} />,
      status: 'Standby',
      desc: 'System topology design and optimization. Dynamically reroutes network architecture for optimal performance.',
      tags: ['Auto-Scaling', 'Load Balancing']
    }
  ];

  return (
    <section className="flex flex-col gap-12 w-full pt-20 relative z-10 font-inter">
      <div className="flex flex-col gap-4 text-center md:text-left">
        <h2 className="font-syne text-3xl md:text-4xl font-bold text-[var(--aura-text)] uppercase tracking-tighter">Neural Agent Fleet</h2>
        <p className="text-[var(--aura-muted)] font-inter text-sm max-w-2xl border-l-2 border-[var(--aura-cyan)] pl-4">
          Specialized autonomous entities designed for discrete operational vectors. Each agent operates with distinct heuristic models tailored for maximum efficiency in their designated domain.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => {
          const isActive = agent.status === 'Active';
          return (
            <div key={agent.id} className="bg-[var(--aura-midnight)] border border-[rgba(100,116,139,0.3)] p-6 flex flex-col gap-4 hover:border-[var(--aura-cyan)] transition-colors group">
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 bg-[var(--aura-slate)] border ${isActive ? 'border-[var(--aura-cyan)] text-[var(--aura-cyan)] group-hover:bg-[rgba(6,182,212,0.1)]' : 'border-[rgba(100,116,139,0.3)] text-[var(--aura-muted)]'} flex items-center justify-center transition-colors`}>
                  {agent.icon}
                </div>
                {isActive ? (
                  <span className="text-[0.65rem] text-[var(--aura-cyan)] uppercase tracking-widest border border-[rgba(6,182,212,0.3)] px-2 py-0.5 bg-[rgba(6,182,212,0.05)] font-mono">
                    Active
                  </span>
                ) : (
                  <span className="text-[0.65rem] text-[var(--aura-muted)] uppercase tracking-widest border border-[rgba(100,116,139,0.3)] px-2 py-0.5 bg-[rgba(100,116,139,0.05)] font-mono">
                    Standby
                  </span>
                )}
              </div>
              <h3 className="font-syne font-bold text-lg text-[var(--aura-text)] uppercase tracking-wide">{agent.title}</h3>
              <p className="text-[var(--aura-muted)] text-xs font-inter leading-relaxed flex-grow">
                {agent.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {agent.tags.map((tag) => (
                  <span key={tag} className="text-[0.6rem] bg-[var(--aura-slate)] text-[var(--aura-text)] px-2 py-1 uppercase border border-[rgba(100,116,139,0.3)] font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
