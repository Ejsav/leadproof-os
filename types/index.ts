export type ScoreCategory = {
  key: string;
  label: string;
  max: number;
  score: number;
  summary: string;
  fix: string;
};

export type AuditResult = {
  website: string;
  overall: number;
  grade: string;
  missedLeadRisk: 'Low' | 'Moderate' | 'High';
  urgency: 'Low' | 'Medium' | 'High';
  revenueImpact: number;
  issues: string[];
  fixes: string[];
  trustEvaluation: string;
  ctaEvaluation: string;
  mobileEvaluation: string;
  localEvaluation: string;
  categories: ScoreCategory[];
};
