import { create } from 'zustand';

export type SessionPhase = 'idle' | 'identity' | 'profile' | 'crunch' | 'offer' | 'success';

export interface AgentStatus {
  name: string;
  id: string;
  icon: string;
  status: 'idle' | 'active' | 'complete' | 'warning';
  message: string;
  confidence?: number;
}

export interface LoanOffer {
  amount: number;
  interestRate: number;
  tenure: number;
  emi: number;
  processingFee: number;
}

export interface SessionState {
  // Phase
  phase: SessionPhase;
  setPhase: (phase: SessionPhase) => void;

  // BTS Score
  btsScore: number;
  setBtsScore: (score: number) => void;
  cibilScore: number;
  setCibilScore: (score: number) => void;

  // Agents
  agents: AgentStatus[];
  updateAgent: (id: string, update: Partial<AgentStatus>) => void;

  // Conversation
  messages: Array<{ role: 'ai' | 'user'; text: string; timestamp: number }>;
  addMessage: (role: 'ai' | 'user', text: string) => void;

  // Loan Offer
  loanOffer: LoanOffer | null;
  setLoanOffer: (offer: LoanOffer) => void;

  // User info extracted
  userInfo: Record<string, string>;
  setUserInfo: (key: string, value: string) => void;

  // Camera
  cameraActive: boolean;
  setCameraActive: (active: boolean) => void;

  // WhatsApp state
  whatsappStep: number;
  setWhatsappStep: (step: number) => void;

  // Reset
  reset: () => void;
}

const defaultAgents: AgentStatus[] = [
  { name: 'Sentinel', id: 'sentinel', icon: '🛡️', status: 'idle', message: 'Standing by...', confidence: 0 },
  { name: 'Scribe', id: 'scribe', icon: '📝', status: 'idle', message: 'Standing by...', confidence: 0 },
  { name: 'Empath', id: 'empath', icon: '🧠', status: 'idle', message: 'Standing by...', confidence: 0 },
  { name: 'Analyst', id: 'analyst', icon: '📊', status: 'idle', message: 'Standing by...', confidence: 0 },
  { name: 'Guardian', id: 'guardian', icon: '⚖️', status: 'idle', message: 'Standing by...', confidence: 0 },
  { name: 'Architect', id: 'architect', icon: '🏗️', status: 'idle', message: 'Standing by...', confidence: 0 },
];

export const useSessionStore = create<SessionState>((set) => ({
  phase: 'idle',
  setPhase: (phase) => set({ phase }),

  btsScore: 0,
  setBtsScore: (btsScore) => set({ btsScore }),
  cibilScore: 0,
  setCibilScore: (cibilScore) => set({ cibilScore }),

  agents: [...defaultAgents],
  updateAgent: (id, update) =>
    set((state) => ({
      agents: state.agents.map((a) => (a.id === id ? { ...a, ...update } : a)),
    })),

  messages: [],
  addMessage: (role, text) =>
    set((state) => ({
      messages: [...state.messages, { role, text, timestamp: Date.now() }],
    })),

  loanOffer: null,
  setLoanOffer: (loanOffer) => set({ loanOffer }),

  userInfo: {},
  setUserInfo: (key, value) =>
    set((state) => ({
      userInfo: { ...state.userInfo, [key]: value },
    })),

  cameraActive: false,
  setCameraActive: (cameraActive) => set({ cameraActive }),

  whatsappStep: 0,
  setWhatsappStep: (whatsappStep) => set({ whatsappStep }),

  reset: () =>
    set({
      phase: 'idle',
      btsScore: 0,
      cibilScore: 0,
      agents: [...defaultAgents],
      messages: [],
      loanOffer: null,
      userInfo: {},
      cameraActive: false,
      whatsappStep: 0,
    }),
}));
