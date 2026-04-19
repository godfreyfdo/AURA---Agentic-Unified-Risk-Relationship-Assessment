'use client';

import { useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, ShieldCheck, Video, MessageSquareQuote, MapPin, Clock3 } from 'lucide-react';

export default function CampaignPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const source = searchParams.get('source') ?? 'unknown';
  const channel = searchParams.get('channel') ?? 'campaign-link';

  const campaignId = useMemo(() => {
    const stamp = Math.random().toString(36).slice(2, 8).toUpperCase();
    return `CMP-${stamp}`;
  }, []);

  const handleStart = () => {
    router.push(`/session?campaign=${encodeURIComponent(campaignId)}&source=${encodeURIComponent(source)}&channel=${encodeURIComponent(channel)}`);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10" style={{ background: 'var(--aura-void)' }}>
      <div
        className="w-full max-w-3xl border p-6 md:p-10"
        style={{
          background: 'rgba(13, 24, 41, 0.72)',
          borderColor: 'rgba(100, 116, 139, 0.25)',
          boxShadow: '0 0 40px rgba(6, 182, 212, 0.08)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="flex flex-col gap-6 md:gap-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-widest font-mono px-3 py-1 border"
                   style={{ borderColor: 'rgba(6,182,212,0.35)', color: 'var(--aura-cyan)' }}>
                <ShieldCheck size={14} /> Campaign Entry
              </div>
              <h1 className="mt-4 text-3xl md:text-5xl font-syne font-bold uppercase tracking-tighter" style={{ color: 'var(--aura-text)' }}>
                Secure Video Loan Journey
              </h1>
              <p className="mt-3 max-w-2xl text-sm md:text-base font-inter leading-relaxed" style={{ color: 'var(--aura-muted)' }}>
                This entry point simulates the campaign link shared through SMS, WhatsApp, email, or a digital campaign.
                Start the session to capture consent, live signals, and eligibility data.
              </p>
            </div>

            <div className="min-w-[220px] rounded-xl border p-4" style={{ borderColor: 'rgba(100,116,139,0.22)', background: 'rgba(4, 8, 18, 0.55)' }}>
              <div className="text-[0.65rem] uppercase tracking-widest font-mono" style={{ color: 'var(--aura-muted)' }}>Campaign ID</div>
              <div className="mt-1 font-mono text-sm" style={{ color: 'var(--aura-cyan)' }}>{campaignId}</div>
              <div className="mt-4 grid gap-2 text-xs font-mono" style={{ color: 'var(--aura-text)' }}>
                <div className="flex items-center gap-2"><MessageSquareQuote size={14} style={{ color: 'var(--aura-cyan)' }} /> Source: {source}</div>
                <div className="flex items-center gap-2"><MapPin size={14} style={{ color: 'var(--aura-cyan)' }} /> Channel: {channel}</div>
                <div className="flex items-center gap-2"><Clock3 size={14} style={{ color: 'var(--aura-cyan)' }} /> Session ready</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              ['Video capture', 'Live audio/video session begins'],
              ['Consent trail', 'Verbal consent and STT capture'],
              ['Risk intake', 'Age, bureau, and policy checks'],
            ].map(([title, body]) => (
              <div key={title} className="border p-4" style={{ borderColor: 'rgba(100,116,139,0.18)', background: 'rgba(8,15,31,0.55)' }}>
                <div className="text-sm font-syne font-bold uppercase tracking-widest" style={{ color: 'var(--aura-text)' }}>{title}</div>
                <div className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--aura-muted)' }}>{body}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between border-t pt-6" style={{ borderColor: 'rgba(100,116,139,0.2)' }}>
            <div className="text-xs uppercase tracking-widest font-mono" style={{ color: 'var(--aura-muted)' }}>
              Step 1 · Campaign link accepted
            </div>
            <button
              onClick={handleStart}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 font-syne font-bold uppercase tracking-widest text-sm transition-all active:scale-[0.98]"
              style={{ background: 'linear-gradient(90deg, var(--aura-cyan), var(--aura-electric))', color: '#0d1829' }}
            >
              Start Secure Video Session
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}