import crypto from 'node:crypto';
import type { BlogPost, BlogSection } from '@/lib/blogPosts';
import { dentalReviews } from '@/lib/reviews';
import { siteConfig } from '@/lib/siteConfig';

const DEFAULT_REPO = process.env.GITHUB_REPO || 'sleepbetterbeforbuyguide-art/drjeinnerguerra';
const DEFAULT_BRANCH = process.env.GITHUB_BRANCH || 'main';
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export interface UpsertBlogInput {
  slug: string;
  title: string;
  metaDescription: string;
  keywords?: string[];
  category?: string;
  readTime?: string;
  dateIso?: string;
  image?: string;
  imageAlt?: string;
  relatedReviewSlug?: string;
  relatedReviewLabel?: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  keyTakeaway: string;
}

/** Verify Bearer token from Meta Muse or REST clients using timing-safe comparison. */
export function verifyMuseBearerAuth(request: Request): boolean {
  const configuredSecret = process.env.MUSE_API_SECRET?.trim();
  if (!configuredSecret) {
    return false;
  }

  const authHeader = request.headers.get('authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const candidate = match ? match[1].trim() : request.headers.get('x-muse-token')?.trim() || '';

  if (!candidate) {
    return false;
  }

  const expectedBuf = Buffer.from(configuredSecret, 'utf8');
  const candidateBuf = Buffer.from(candidate, 'utf8');
  if (expectedBuf.length !== candidateBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, candidateBuf);
}

function getGitHubHeaders() {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    throw new Error('GITHUB_TOKEN is not configured in environment variables.');
  }
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
    'User-Agent': 'drjeinnerguerra-muse-connector',
  };
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatBlogDates(dateIsoInput?: string) {
  const iso = dateIsoInput && /^\d{4}-\d{2}-\d{2}$/.test(dateIsoInput.trim())
    ? dateIsoInput.trim()
    : new Date().toISOString().slice(0, 10);

  const [year, monthStr, dayStr] = iso.split('-');
  const monthIdx = Math.max(0, Math.min(11, Number(monthStr) - 1));
  return {
    dateIso: iso,
    dateDay: dayStr.padStart(2, '0'),
    dateMonth: MONTHS_SHORT[monthIdx],
    dateFull: `${MONTHS_FULL[monthIdx]} ${dayStr.padStart(2, '0')}, ${year}`,
  };
}

export function normalizeBlogPayload(input: UpsertBlogInput): BlogPost {
  const slug = slugify(input.slug || input.title);
  if (!slug) {
    throw new Error('A valid slug or title is required.');
  }
  if (!input.title?.trim() || !input.metaDescription?.trim() || !input.intro?.trim() || !input.excerpt?.trim()) {
    throw new Error('title, metaDescription, excerpt, and intro are required fields.');
  }
  if (!Array.isArray(input.sections) || input.sections.length === 0) {
    throw new Error('At least one section with heading and paragraphs is required.');
  }

  const dates = formatBlogDates(input.dateIso);
  const safeDesc = input.metaDescription.trim().slice(0, 160);
  const safeImage =
    input.image && input.image.startsWith('/images/')
      ? input.image
      : '/images/editorial/veneers-craft.jpg';

  return {
    slug,
    title: input.title.trim(),
    metaDescription: safeDesc,
    keywords: Array.isArray(input.keywords) && input.keywords.length > 0
      ? input.keywords.map((k) => k.trim()).filter(Boolean)
      : [slug.replace(/-/g, ' '), 'Dr. Jeinner Guerra'],
    category: input.category?.trim() || 'Dental Education',
    readTime: input.readTime?.trim() || '5 min read',
    ...dates,
    image: safeImage,
    imageAlt: input.imageAlt?.trim() || `Clinical dental visual illustrating ${input.title.trim()}`,
    ...(input.relatedReviewSlug ? { relatedReviewSlug: slugify(input.relatedReviewSlug) } : {}),
    ...(input.relatedReviewLabel ? { relatedReviewLabel: input.relatedReviewLabel.trim() } : {}),
    excerpt: input.excerpt.trim(),
    intro: input.intro.trim(),
    sections: input.sections.map((s) => ({
      heading: s.heading.trim(),
      paragraphs: (s.paragraphs || []).map((p) => p.trim()).filter(Boolean),
      ...(Array.isArray(s.bullets) && s.bullets.length > 0
        ? { bullets: s.bullets.map((b) => b.trim()).filter(Boolean) }
        : {}),
    })),
    keyTakeaway: input.keyTakeaway.trim(),
  };
}

interface GitHubDirItem {
  name: string;
  path: string;
  sha: string;
  type: string;
}

interface GitHubFileResponse {
  content: string;
  sha: string;
  encoding: string;
}

export async function listBlogsFromGitHub(): Promise<Array<{
  slug: string;
  title: string;
  category: string;
  dateIso: string;
  url: string;
  relatedReviewSlug?: string;
}>> {
  const headers = getGitHubHeaders();
  const res = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/content/blogs?ref=${DEFAULT_BRANCH}`,
    { headers, cache: 'no-store' },
  );

  if (!res.ok) {
    throw new Error(`Failed to list GitHub blog files (${res.status}).`);
  }

  const items = (await res.json()) as GitHubDirItem[];
  const jsonFiles = items.filter((item) => item.type === 'file' && item.name.endsWith('.json'));

  const posts = await Promise.all(
    jsonFiles.map(async (item) => {
      const slug = item.name.replace(/\.json$/, '');
      const post = await getBlogFromGitHub(slug);
      return {
        slug: post.slug,
        title: post.title,
        category: post.category,
        dateIso: post.dateIso,
        url: `${siteConfig.domain}/blog/${post.slug}/`,
        ...(post.relatedReviewSlug ? { relatedReviewSlug: post.relatedReviewSlug } : {}),
      };
    }),
  );

  return posts.sort((a, b) => b.dateIso.localeCompare(a.dateIso));
}

export async function getBlogFromGitHub(slugInput: string): Promise<BlogPost & { sha: string }> {
  const slug = slugify(slugInput);
  const headers = getGitHubHeaders();
  const res = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/content/blogs/${slug}.json?ref=${DEFAULT_BRANCH}`,
    { headers, cache: 'no-store' },
  );

  if (!res.ok) {
    throw new Error(`Blog post "${slug}" not found (${res.status}).`);
  }

  const data = (await res.json()) as GitHubFileResponse;
  const decoded = Buffer.from(data.content, 'base64').toString('utf8');
  return { ...(JSON.parse(decoded) as BlogPost), sha: data.sha };
}

export async function upsertBlogToGitHub(input: UpsertBlogInput) {
  const normalized = normalizeBlogPayload(input);
  const filePath = `content/blogs/${normalized.slug}.json`;
  const headers = getGitHubHeaders();

  let existingSha: string | undefined;
  const check = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/${filePath}?ref=${DEFAULT_BRANCH}`,
    { headers, cache: 'no-store' },
  );
  if (check.ok) {
    const existing = (await check.json()) as { sha: string };
    existingSha = existing.sha;
  }

  const contentB64 = Buffer.from(JSON.stringify(normalized, null, 2) + '\n', 'utf8').toString('base64');
  const commitRes = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/${filePath}`,
    {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: `${existingSha ? 'Update' : 'Publish'} blog via Meta Muse: ${normalized.slug}`,
        content: contentB64,
        branch: DEFAULT_BRANCH,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    },
  );

  if (!commitRes.ok) {
    const errText = await commitRes.text();
    throw new Error(`GitHub commit failed (${commitRes.status}): ${errText}`);
  }

  const result = (await commitRes.json()) as { commit: { sha: string; html_url: string } };
  return {
    status: existingSha ? 'updated' : 'created',
    slug: normalized.slug,
    url: `${siteConfig.domain}/blog/${normalized.slug}/`,
    dateIso: normalized.dateIso,
    commitSha: result.commit.sha,
    commitUrl: result.commit.html_url,
    deploymentNote: 'Vercel automatically builds and publishes this update in ~45 seconds.',
  };
}

export async function deleteBlogFromGitHub(slugInput: string) {
  const slug = slugify(slugInput);
  const filePath = `content/blogs/${slug}.json`;
  const headers = getGitHubHeaders();

  const existing = await getBlogFromGitHub(slug);
  const delRes = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/${filePath}`,
    {
      method: 'DELETE',
      headers,
      body: JSON.stringify({
        message: `Remove blog via Meta Muse: ${slug}`,
        sha: existing.sha,
        branch: DEFAULT_BRANCH,
      }),
    },
  );

  if (!delRes.ok) {
    const errText = await delRes.text();
    throw new Error(`Failed to delete blog (${delRes.status}): ${errText}`);
  }

  const result = (await delRes.json()) as { commit: { sha: string } };
  return {
    status: 'deleted',
    slug,
    commitSha: result.commit.sha,
    deploymentNote: 'Vercel automatically removes the route on rebuild (~45 seconds).',
  };
}

export function getSiteOverviewForMuse() {
  return {
    brand: siteConfig.brandName,
    domain: siteConfig.domain,
    languages: siteConfig.languages,
    clinicAddress: siteConfig.address,
    reviews: dentalReviews.map((r) => ({
      slug: r.slug,
      productName: r.productName,
      url: `${siteConfig.domain}/reviews/${r.slug}/`,
      orderRedirectPath: r.officialUrl,
      overallScore: r.overallScore,
    })),
    availableImages: [
      '/images/editorial/veneers-craft.jpg',
      '/images/editorial/digital-smile-3d.jpg',
      '/images/editorial/smile-lifestyle.jpg',
      '/images/blog/l1.webp',
      '/images/blog/l2.webp',
      '/images/blog/l3.webp',
      '/images/blog/l4.webp',
      '/images/blog/l5.webp',
      '/images/blog/l6.webp',
      '/images/misc/p3.webp',
      '/images/reviews/prodentim/prodentim-hero.webp',
      '/images/reviews/prodentim/prodentim-blend.webp',
      '/images/reviews/prodentim/prodentim-3-bottles.webp',
      '/images/reviews/prodentim/prodentim-og.jpg',
    ],
    guidelines: [
      'Write original US-English clinical guides; keep metaDescription under 160 chars.',
      'To build ProDentim topical authority, set relatedReviewSlug: "prodentim-reviews" on oral probiotic blogs.',
      'Avoid using year 2027 in blog dates or titles; supply dateIso in YYYY-MM-DD format.',
    ],
  };
}
