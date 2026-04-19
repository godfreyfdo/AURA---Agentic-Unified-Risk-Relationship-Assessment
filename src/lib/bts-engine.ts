/**
 * BTS Engine — Behavioral Trust Score Calculator
 * 
 * The BTS is a proprietary score (0-100) that blends behavioral signals
 * from the video session with traditional credit bureau data.
 * 
 * Formula: FinalScore = (BTS * 0.4) + (NormalizedCIBIL * 0.35) + (DocumentScore * 0.15) + (ConsistencyBonus * 0.10)
 */

export interface BTSSignal {
  source: 'sentinel' | 'scribe' | 'empath' | 'analyst' | 'guardian';
  type: string;
  value: number; // 0-1
  weight: number;
  timestamp: number;
}

export interface BTSBreakdown {
  behavioral: number;
  bureau: number;
  document: number;
  consistency: number;
  total: number;
  grade: string;
  gradeColor: string;
}

export function calculateBTS(
  rawBTS: number,
  cibilScore: number,
  documentScore: number = 95,
  consistencyBonus: number = 85
): BTSBreakdown {
  const normalizedCIBIL = ((cibilScore - 300) / 600) * 100;

  const behavioral = rawBTS * 0.4;
  const bureau = normalizedCIBIL * 0.35;
  const document = documentScore * 0.15;
  const consistency = consistencyBonus * 0.10;

  const total = Math.min(100, Math.round(behavioral + bureau + document + consistency));

  let grade: string;
  let gradeColor: string;
  if (total >= 85) { grade = 'Elite'; gradeColor = '#10b981'; }
  else if (total >= 70) { grade = 'Premium'; gradeColor = '#06b6d4'; }
  else if (total >= 55) { grade = 'Standard'; gradeColor = '#f59e0b'; }
  else if (total >= 40) { grade = 'Cautious'; gradeColor = '#f97316'; }
  else { grade = 'High Risk'; gradeColor = '#ef4444'; }

  return { behavioral, bureau, document, consistency, total, grade, gradeColor };
}

export function calculateEMI(principal: number, annualRate: number, tenureMonths: number): number {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / tenureMonths;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
              (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  return Math.round(emi);
}

export function getNegotiationRange(btsTotal: number) {
  if (btsTotal >= 85) return { minRate: 10.5, maxRate: 12.5, maxAmount: 2500000 };
  if (btsTotal >= 70) return { minRate: 11.5, maxRate: 14.0, maxAmount: 2000000 };
  if (btsTotal >= 55) return { minRate: 13.0, maxRate: 16.0, maxAmount: 1500000 };
  return { minRate: 15.0, maxRate: 18.0, maxAmount: 1000000 };
}
