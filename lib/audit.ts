import { categoryBlueprint } from '@/data/mockAudit';
import { AuditResult } from '@/types';

const gradeFromScore = (score: number) => {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
};

export const runDemoAudit = (website: string): AuditResult => {
  const seed = website.length || 13;
  const categories = categoryBlueprint.map((item, i) => {
    const variance = ((seed * (i + 3)) % 7) - 3;
    const base = Math.round(item.max * 0.62);
    const score = Math.max(4, Math.min(item.max, base + variance));
    return { ...item, score };
  });

  const overall = categories.reduce((a, c) => a + c.score, 0);
  return {
    website,
    overall,
    grade: gradeFromScore(overall),
    missedLeadRisk: overall > 80 ? 'Low' : overall > 65 ? 'Moderate' : 'High',
    urgency: overall > 80 ? 'Low' : overall > 65 ? 'Medium' : 'High',
    revenueImpact: Math.round((100 - overall) * 420),
    issues: [
      'Weak above-the-fold CTA',
      'No clear quote request path',
      'Missing trust signals near decision points',
      'Poor mobile tap targets',
      'No FAQ structure for answer engine optimization'
    ],
    fixes: [
      'Install a single primary CTA with speed-to-value promise',
      'Introduce a 3-step quote funnel on homepage',
      'Move reviews, badges, and guarantees near conversion points',
      'Increase mobile button touch areas and simplify nav choices',
      'Add location + service FAQs with concise answer blocks'
    ],
    trustEvaluation: 'Trust assets exist but are separated from conversion moments.',
    ctaEvaluation: 'The main CTA is not specific enough to drive immediate action.',
    mobileEvaluation: 'Navigation and interaction density create friction on phones.',
    localEvaluation: 'Local relevance is present but not structured for AEO/Local pack visibility.',
    categories,
  };
};
