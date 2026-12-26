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
  brand?: string;
  category: 'Oral Probiotics' | 'Gum & Enamel Care' | 'Whitening Support';
  headline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  updatedDate: string;
  publishedDateIso?: string;
  updatedDateIso?: string;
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

const REQUIRED_REVIEW_FIELDS: (keyof DentalReview)[] = [
  'slug', 'productName', 'category', 'headline', 'metaTitle', 'metaDescription',
  'keywords', 'updatedDate', 'readTime', 'image', 'imageAlt', 'officialUrl',
  'overallScore', 'verdictTitle', 'summary', 'subScores', 'quickOverview',
  'editorialIntroSections', 'triageItems', 'ingredients', 'labelNotes',
  'veneerAndEnamelSafety', 'pricingTiers', 'guaranteeDetails',
  'valueAnalysisParagraphs', 'preBuyChecklist', 'pros', 'cons', 'usageSteps',
  'dailyRoutineSections', 'thirtyDayTracker', 'safetyConsiderations',
  'comparisonRows', 'faqs', 'finalVerdictParagraphs', 'clinicalSources',
];

function loadReviewsFromDisk(): DentalReview[] {
  const dir = path.join(process.cwd(), 'content', 'reviews');
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .sort();

  const reviews = files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    let review: DentalReview;
    try {
      review = JSON.parse(raw) as DentalReview;
    } catch {
      throw new Error(`[content] content/reviews/${file}: invalid JSON hai, commas/quotes check karo.`);
    }
    validateReview(review, file);
    return review;
  });

  const seen = new Set<string>();
  for (const review of reviews) {
    if (seen.has(review.slug)) {
      throw new Error(`[content] Duplicate review slug "${review.slug}" — har review ka slug unique rakho.`);
    }
    seen.add(review.slug);
  }
  return reviews;
}

export const dentalReviews: DentalReview[] = loadReviewsFromDisk();

export function getDentalReviewBySlug(slug: string): DentalReview | undefined {
  return dentalReviews.find((review) => review.slug === slug);
}

// Build-time validation: naya review file add karte waqt galti ho to
// build yahin clear message ke saath rukega, live site par galat page nahi jayega.

function validateReview(review: DentalReview, file: string): void {
  const where = `[content] content/reviews/${file}`;
  for (const field of REQUIRED_REVIEW_FIELDS) {
    const value = review[field];
    if (value === undefined || value === null || value === '' ||
        (Array.isArray(value) && value.length === 0)) {
      throw new Error(`${where}: zaroori field "${field}" missing ya empty hai. Template dekho: content/templates/review-template.json`);
    }
  }
  if (review.slug !== file.replace(/\.json$/, '')) {
    throw new Error(`${where}: slug "${review.slug}" file name se match nahi karta. File ka naam "${review.slug}.json" rakho.`);
  }
  if (typeof review.overallScore !== 'number' || review.overallScore < 0 || review.overallScore > 5) {
    throw new Error(`${where}: overallScore 0 se 5 ke beech number hona chahiye.`);
  }
  for (const field of ['publishedDateIso', 'updatedDateIso'] as const) {
    const value = review[field];
    if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      throw new Error(`${where}: ${field} "YYYY-MM-DD" format mein rakho (schema/sitemap ke liye).`);
    }
  }
  for (const tier of review.pricingTiers) {
    if (!/\d/.test(tier.totalPrice || '')) {
      throw new Error(`${where}: pricingTiers mein har tier ka totalPrice number ke saath rakho, jaise "$158" (schema price yahin se banta hai).`);
    }
  }
}
