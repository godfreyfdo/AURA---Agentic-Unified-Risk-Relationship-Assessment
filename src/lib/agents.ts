export interface AgentDefinition {
  id: string;
  name: string;
  fullName: string;
  icon: string;
  color: string;
  description: string;
  capabilities: string[];
}

export const AGENTS: AgentDefinition[] = [
  {
    id: 'sentinel',
    name: 'Sentinel',
    fullName: 'The Sentinel — Liveness & Deepfake Guard',
    icon: '🛡️',
    color: '#ef4444',
    description: 'Verifies identity, detects deepfakes, and confirms liveness through advanced biometric analysis.',
    capabilities: ['3D Face Mapping', 'Deepfake Detection', 'Liveness Challenge', 'Photo Match'],
  },
  {
    id: 'scribe',
    name: 'Scribe',
    fullName: 'The Scribe — Document Intelligence',
    icon: '📝',
    color: '#3b82f6',
    description: 'Reads and extracts data from identity documents in real-time using advanced OCR.',
    capabilities: ['PAN/Aadhaar OCR', 'Tampering Detection', 'Data Extraction', 'Cross-Validation'],
  },
  {
    id: 'empath',
    name: 'Empath',
    fullName: 'The Empath — Behavioral Analysis',
    icon: '🧠',
    color: '#8b5cf6',
    description: 'Analyzes voice stress, micro-expressions, and behavioral cues for trust assessment.',
    capabilities: ['Voice Stress Analysis', 'Micro-Expression Reading', 'Response Timing', 'Confidence Mapping'],
  },
  {
    id: 'analyst',
    name: 'Analyst',
    fullName: 'The Analyst — Risk & Bureau Intelligence',
    icon: '📊',
    color: '#06b6d4',
    description: 'Pulls credit bureau data, analyzes financial patterns, and calculates risk scores.',
    capabilities: ['CIBIL Integration', 'Income Verification', 'Debt-to-Income', 'Pattern Analysis'],
  },
  {
    id: 'guardian',
    name: 'Guardian',
    fullName: 'The Guardian — Compliance Shield',
    icon: '⚖️',
    color: '#10b981',
    description: 'Ensures RBI compliance, maintains audit trails, and manages regulatory requirements.',
    capabilities: ['KYC Compliance', 'RBI Guidelines', 'AML Screening', 'Audit Logging'],
  },
  {
    id: 'architect',
    name: 'Architect',
    fullName: 'The Architect — Offer & Negotiation Engine',
    icon: '🏗️',
    color: '#f59e0b',
    description: 'Structures personalized loan offers and manages real-time negotiation within risk boundaries.',
    capabilities: ['Dynamic Pricing', 'Offer Structuring', 'Rate Negotiation', 'Approval Logic'],
  },
];

export const CONVERSATION_SCRIPT = {
  identity: [
    { delay: 2000, text: "Welcome to your AURA session. I'm scanning your environment for optimal verification conditions." },
    { delay: 5000, text: "Please look directly at the camera. I'm performing a liveness check..." },
    { delay: 8000, text: "Liveness confirmed! You are verified as a real person. Now, please hold your PAN card or Aadhaar visible to the camera." },
    { delay: 14000, text: "Excellent! I've captured your document. Extracting details now..." },
    { delay: 18000, text: "Identity verification complete. All documents authenticated. Moving to your profile assessment." },
  ],
  profile: [
    { delay: 1000, text: "Now I'd like to understand your financial profile. What is the primary purpose of this loan?" },
    { delay: 8000, text: "Business expansion — great. Can you tell me about your monthly revenue or income?" },
    { delay: 15000, text: "Thank you. I'm cross-referencing with bureau data and GST records. How long have you been in this business?" },
    { delay: 22000, text: "Noted. Our analysis agents are building your risk profile in real-time. One last question — do you have any existing EMI obligations?" },
    { delay: 28000, text: "Perfect. I have all the information I need. Let me run the final analysis..." },
  ],
  offer: [
    { delay: 2000, text: "Based on your Behavioral Trust Score and financial analysis, I've prepared a personalized offer for you." },
    { delay: 5000, text: "This offer reflects your excellent trust profile. Feel free to discuss the terms — I have some flexibility." },
  ],
};

export const BTS_EVENTS = [
  { time: 3000, delta: 12, reason: 'Prompt session initiation' },
  { time: 6000, delta: 15, reason: 'Liveness check passed' },
  { time: 10000, delta: 8, reason: 'Consistent facial orientation' },
  { time: 15000, delta: 10, reason: 'Document presented promptly' },
  { time: 19000, delta: 5, reason: 'Document authenticity confirmed' },
  { time: 24000, delta: 7, reason: 'Confident vocal patterns' },
  { time: 28000, delta: 6, reason: 'Consistent response timing' },
  { time: 32000, delta: 5, reason: 'Eye contact maintained' },
  { time: 36000, delta: 4, reason: 'Income/revenue data correlated' },
  { time: 39000, delta: 8, reason: 'No deceptive microexpressions' },
  { time: 42000, delta: 4, reason: 'Transparent EMI disclosure' },
];
