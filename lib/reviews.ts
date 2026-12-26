import fs from 'node:fs';
import path from 'node:path';

export interface ReviewSubScore {
  label: string;
  score: number;
  note: string;
}

export interface ReviewIngredient {
  name: string;
  doseOrRole: string;
  mechanism: string;
  evidenceLevel: string;
  watchout: string;
}

export interface ReviewPricingTier {
  tier: string;
  supply: string;
  totalPrice: string;
  perBottle: string;
  shipping: string;
  image: string;
  imageAlt: string;
  recommended?: boolean;
}

export interface ReviewComparisonRow {
  feature: string;
  product: string;
  alternative: string;
}

export interface ReviewFaq {
  question: string;
  answer: string;
}

export interface ReviewQuickRow {
  label: string;
  value: string;
}

export interface ReviewTextCard {
  title: string;
  tag?: string;
  detail: string;
}

export interface ReviewHighlightStat {
  badge: string;
  stat: string;
  detail: string;
}

export interface ReviewEditorialSection {
  id: string;
  heading: string;
  paragraphs: string[];
  highlightStat?: ReviewHighlightStat;
  cards?: ReviewTextCard[];
  bullets?: string[];
  callout?: {
    title: string;
    text: string;
  };
}

export interface ReviewTriageItem {
  scenario: string;
  guidance: string;
  actionLabel: string;
  actionHref: string;
}

export interface ReviewUsageStep {
  step: string;
  title: string;
  detail: string;
}

export interface ReviewSourceLink {
  label: string;
  url: string;
}

export interface ReviewStrainVisual {
  name: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  clinicalNote: string;
}

export interface ReviewBonusItem {
  badge: string;
  title: string;
  retailValue: string;
  includedWith: string;
  image: string;
  imageAlt: string;
  description: string;
  dentistTip: string;
}

export interface DentalReview {
  slug: string;
  productName: string;
  category: 'Oral Probiotics' | 'Gum & Enamel Care' | 'Whitening Support';
  headline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  updatedDate: string;
  readTime: string;
  image: string;
  ogImage?: string;
  imageAlt: string;
  blendImage?: string;
  blendImageAlt?: string;
  certificationsImage?: string;
  certificationsImageAlt?: string;
  guaranteeImage?: string;
  guaranteeImageAlt?: string;
  officialUrl: string;
  overallScore: number;
  verdictTitle: string;
  summary: string;
  subScores: ReviewSubScore[];
  quickOverview: ReviewQuickRow[];
  editorialIntroSections: ReviewEditorialSection[];
  triageItems: ReviewTriageItem[];
  strainVisuals?: ReviewStrainVisual[];
  ingredients: ReviewIngredient[];
  labelNotes: string[];
  veneerAndEnamelSafety: {
    summary: string;
    points: string[];
  };
  pricingTiers: ReviewPricingTier[];
  bonuses?: ReviewBonusItem[];
  guaranteeDetails: string;
  valueAnalysisParagraphs: string[];
  preBuyChecklist: string[];
  pros: string[];
  cons: string[];
  usageSteps: ReviewUsageStep[];
  dailyRoutineSections: ReviewEditorialSection[];
  thirtyDayTracker: string[];
  safetyConsiderations: {
    summary: string;
    consultGroups: string[];
    extraNote: string;
  };
  comparisonRows: ReviewComparisonRow[];
  faqs: ReviewFaq[];
  finalVerdictParagraphs: string[];
  clinicalSources: ReviewSourceLink[];
}

function loadReviewsFromDisk(): DentalReview[] {
  const dir = path.join(process.cwd(), 'content', 'reviews');
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    return JSON.parse(raw) as DentalReview;
  });
}

export const dentalReviews: DentalReview[] = loadReviewsFromDisk();

export function getDentalReviewBySlug(slug: string): DentalReview | undefined {
  return dentalReviews.find((review) => review.slug === slug);
}
