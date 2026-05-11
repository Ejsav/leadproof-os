import { ScoreCategory } from '@/types';

export const categoryBlueprint: Omit<ScoreCategory, 'score'>[] = [
  { key: 'first', label: 'First Impression', max: 15, summary: 'Hero copy communicates service but lacks confidence cues.', fix: 'Lead with outcome-driven heading and fast proof stack.' },
  { key: 'cta', label: 'CTA Clarity', max: 20, summary: 'Primary action is buried and generic.', fix: 'Use high-contrast “Get Fast Quote” CTA above fold and sticky on mobile.' },
  { key: 'trust', label: 'Trust Signals', max: 15, summary: 'Reviews and credentials are missing near decision points.', fix: 'Surface star rating, guarantee, and badges beside CTA areas.' },
  { key: 'mobile', label: 'Mobile UX', max: 15, summary: 'Tap targets and spacing create friction on small screens.', fix: 'Increase button size, compress copy, and simplify form steps.' },
  { key: 'local', label: 'Local SEO/AEO', max: 15, summary: 'FAQ and service-area schema structure is weak.', fix: 'Add location-specific FAQ clusters and clear service-area proof.' },
  { key: 'flow', label: 'Lead Capture Flow', max: 20, summary: 'Quote path requires too many decisions before contact.', fix: 'Reduce to 3-step quote flow with instant reassurance.' },
];
