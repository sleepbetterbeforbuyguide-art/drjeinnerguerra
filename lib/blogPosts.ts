import fs from 'node:fs';
import path from 'node:path';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  readTime: string;
  dateDay: string;
  dateMonth: string;
  dateFull: string;
  dateIso: string;
  updatedDateIso?: string;
  image: string;
  imageAlt: string;
  relatedReviewSlug?: string;
  relatedReviewLabel?: string;
  relatedReviewSummary?: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  keyTakeaway: string;
}

const REQUIRED_BLOG_FIELDS: (keyof BlogPost)[] = [
  'slug', 'title', 'metaDescription', 'keywords', 'category', 'readTime',
  'dateDay', 'dateMonth', 'dateFull', 'dateIso', 'image', 'imageAlt',
  'excerpt', 'intro', 'sections', 'keyTakeaway',
];

function loadBlogPostsFromDisk(): BlogPost[] {
  const dir = path.join(process.cwd(), 'content', 'blogs');
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .sort();

  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    let post: BlogPost;
    try {
      post = JSON.parse(raw) as BlogPost;
    } catch {
      throw new Error(`[content] content/blogs/${file}: invalid JSON hai, commas/quotes check karo.`);
    }
    validateBlogPost(post, file);
    return post;
  });

  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) {
      throw new Error(`[content] Duplicate blog slug "${post.slug}" — har blog ka slug unique rakho.`);
    }
    seen.add(post.slug);
  }

  // Sort newest first by ISO date (falls back cleanly to slug order on tie)
  return posts.sort((a, b) => (b.dateIso || '').localeCompare(a.dateIso || ''));
}

export const blogPosts: BlogPost[] = loadBlogPostsFromDisk();

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

// Build-time validation (reviews jaisa hi): galat blog file build par hi rukega.

function validateBlogPost(post: BlogPost, file: string): void {
  const where = `[content] content/blogs/${file}`;
  for (const field of REQUIRED_BLOG_FIELDS) {
    const value = post[field];
    if (value === undefined || value === null || value === '' ||
        (Array.isArray(value) && value.length === 0)) {
      throw new Error(`${where}: zaroori field "${field}" missing ya empty hai. Template dekho: content/templates/blog-template.json`);
    }
  }
  if (post.slug !== file.replace(/\.json$/, '')) {
    throw new Error(`${where}: slug "${post.slug}" file name se match nahi karta. File ka naam "${post.slug}.json" rakho.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.dateIso)) {
    throw new Error(`${where}: dateIso "YYYY-MM-DD" format mein rakho (schema/sitemap ke liye).`);
  }
  if (post.updatedDateIso && !/^\d{4}-\d{2}-\d{2}$/.test(post.updatedDateIso)) {
    throw new Error(`${where}: updatedDateIso "YYYY-MM-DD" format mein rakho.`);
  }
}

// Topical internal linking: pehle same review cluster, phir same category,
// phir shared keywords; bachi jagah recent posts se bharti hai.
// Naya blog/review add hote hi related lists khud update ho jati hain.
function relatedScore(a: BlogPost, b: BlogPost): number {
  let score = 0;
  if (a.relatedReviewSlug && a.relatedReviewSlug === b.relatedReviewSlug) score += 3;
  if (a.category === b.category) score += 2;
  const keywords = new Set(a.keywords.map((k) => k.toLowerCase()));
  for (const k of b.keywords) if (keywords.has(k.toLowerCase())) score += 1;
  return score;
}

export function getRelatedBlogPosts(post: BlogPost, limit = 4): BlogPost[] {
  return blogPosts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: relatedScore(post, p) }))
    .sort((x, y) => y.score - x.score || (y.p.dateIso || '').localeCompare(x.p.dateIso || ''))
    .slice(0, limit)
    .map(({ p }) => p);
}

export function getBlogPostsForReview(reviewSlug: string, category: string, limit = 5): BlogPost[] {
  return blogPosts
    .map((p) => ({
      p,
      score:
        (p.relatedReviewSlug === reviewSlug ? 3 : 0) +
        (p.category === category ? 2 : 0),
    }))
    .sort((x, y) => y.score - x.score || (y.p.dateIso || '').localeCompare(x.p.dateIso || ''))
    .slice(0, limit)
    .map(({ p }) => p);
}
