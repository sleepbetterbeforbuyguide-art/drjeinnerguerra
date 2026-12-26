import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import type { BlogPost, BlogSection } from '@/lib/blogPosts';
import type { DentalReview } from '@/lib/reviews';
import { siteConfig, type SiteSettings } from '@/lib/siteConfig';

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

/** Verify Bearer token from Meta Muse, /admin dashboard, or REST clients using timing-safe comparison. */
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
    'User-Agent': 'drjeinnerguerra-muse-cms',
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
  const iso =
    dateIsoInput && /^\d{4}-\d{2}-\d{2}$/.test(dateIsoInput.trim())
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

async function listGitHubDirectory(dirPath: string): Promise<GitHubDirItem[]> {
  const headers = getGitHubHeaders();
  const res = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/${dirPath}?ref=${DEFAULT_BRANCH}`,
    { headers, cache: 'no-store' },
  );
  if (!res.ok) {
    throw new Error(`Failed to list GitHub directory ${dirPath} (${res.status}).`);
  }
  return (await res.json()) as GitHubDirItem[];
}

async function readGitHubJsonFile<T>(filePath: string): Promise<{ data: T; sha: string }> {
  const headers = getGitHubHeaders();
  const res = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/${filePath}?ref=${DEFAULT_BRANCH}`,
    { headers, cache: 'no-store' },
  );
  if (!res.ok) {
    throw new Error(`File "${filePath}" not found (${res.status}).`);
  }
  const json = (await res.json()) as GitHubFileResponse;
  const decoded = Buffer.from(json.content, 'base64').toString('utf8');
  return { data: JSON.parse(decoded) as T, sha: json.sha };
}

async function writeGitHubJsonFile(filePath: string, payload: unknown, commitMessage: string) {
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

  const contentB64 = Buffer.from(JSON.stringify(payload, null, 2) + '\n', 'utf8').toString('base64');
  const commitRes = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/${filePath}`,
    {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: commitMessage,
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
    action: existingSha ? 'updated' : 'created',
    commitSha: result.commit.sha,
    commitUrl: result.commit.html_url,
  };
}

async function deleteGitHubFile(filePath: string, commitMessage: string) {
  const headers = getGitHubHeaders();
  const { sha } = await readGitHubJsonFile<unknown>(filePath);

  const delRes = await fetch(
    `https://api.github.com/repos/${DEFAULT_REPO}/contents/${filePath}`,
    {
      method: 'DELETE',
      headers,
      body: JSON.stringify({
        message: commitMessage,
        sha,
        branch: DEFAULT_BRANCH,
      }),
    },
  );

  if (!delRes.ok) {
    const errText = await delRes.text();
    throw new Error(`Failed to delete ${filePath} (${delRes.status}): ${errText}`);
  }

  const result = (await delRes.json()) as { commit: { sha: string } };
  return { action: 'deleted', commitSha: result.commit.sha };
}

function triggerSiteRevalidation(paths: string[]) {
  try {
    for (const p of paths) {
      revalidatePath(p);
    }
  } catch {
    // Safe no-op outside Next request lifecycle
  }
}

/* =========================================================================
   BLOG POSTS (content/blogs/*.json)
   ========================================================================= */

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
  const safeImage =
    input.image && input.image.startsWith('/images/')
      ? input.image
      : '/images/editorial/veneers-craft.jpg';

  return {
    slug,
    title: input.title.trim(),
    metaDescription: input.metaDescription.trim().slice(0, 160),
    keywords:
      Array.isArray(input.keywords) && input.keywords.length > 0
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

export async function listBlogsFromGitHub() {
  const items = await listGitHubDirectory('content/blogs');
  const jsonFiles = items.filter((i) => i.type === 'file' && i.name.endsWith('.json'));
  const posts = await Promise.all(
    jsonFiles.map(async (item) => {
      const { data } = await readGitHubJsonFile<BlogPost>(item.path);
      return {
        slug: data.slug,
        title: data.title,
        category: data.category,
        dateIso: data.dateIso,
        dateFull: data.dateFull,
        url: `${siteConfig.domain}/blog/${data.slug}/`,
        relatedReviewSlug: data.relatedReviewSlug,
      };
    }),
  );
  return posts.sort((a, b) => (b.dateIso || '').localeCompare(a.dateIso || ''));
}

export async function getBlogFromGitHub(slugInput: string): Promise<BlogPost> {
  const slug = slugify(slugInput);
  const { data } = await readGitHubJsonFile<BlogPost>(`content/blogs/${slug}.json`);
  return data;
}

export async function upsertBlogToGitHub(input: UpsertBlogInput) {
  const normalized = normalizeBlogPayload(input);
  const res = await writeGitHubJsonFile(
    `content/blogs/${normalized.slug}.json`,
    normalized,
    `${input.slug ? 'Save' : 'Create'} blog via Muse CMS: ${normalized.slug}`,
  );
  triggerSiteRevalidation(['/', '/blog', `/blog/${normalized.slug}`, '/sitemap.xml']);
  return {
    status: res.action,
    slug: normalized.slug,
    url: `${siteConfig.domain}/blog/${normalized.slug}/`,
    dateIso: normalized.dateIso,
    commitSha: res.commitSha,
    commitUrl: res.commitUrl,
    deploymentNote: 'Saved cleanly to repository; Vercel automatically publishes in ~45 seconds.',
  };
}

export async function deleteBlogFromGitHub(slugInput: string) {
  const slug = slugify(slugInput);
  const res = await deleteGitHubFile(`content/blogs/${slug}.json`, `Delete blog via Muse CMS: ${slug}`);
  triggerSiteRevalidation(['/', '/blog', `/blog/${slug}`, '/sitemap.xml']);
  return { status: res.action, slug, commitSha: res.commitSha };
}

/* =========================================================================
   PRODUCT REVIEWS (content/reviews/*.json)
   ========================================================================= */

export async function listReviewsFromGitHub() {
  const items = await listGitHubDirectory('content/reviews');
  const jsonFiles = items.filter((i) => i.type === 'file' && i.name.endsWith('.json'));
  const reviews = await Promise.all(
    jsonFiles.map(async (item) => {
      const { data } = await readGitHubJsonFile<DentalReview>(item.path);
      return {
        slug: data.slug,
        productName: data.productName,
        category: data.category,
        overallScore: data.overallScore,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        officialUrl: data.officialUrl,
        url: `${siteConfig.domain}/reviews/${data.slug}/`,
      };
    }),
  );
  return reviews;
}

export async function getReviewFromGitHub(slugInput: string): Promise<DentalReview> {
  const slug = slugify(slugInput);
  const { data } = await readGitHubJsonFile<DentalReview>(`content/reviews/${slug}.json`);
  return data;
}

export async function upsertReviewToGitHub(input: DentalReview) {
  const slug = slugify(input.slug || input.productName);
  if (!slug || !input.productName?.trim() || !input.headline?.trim()) {
    throw new Error('Review requires valid slug, productName, and headline.');
  }
  const normalized: DentalReview = {
    ...input,
    slug,
    metaDescription: (input.metaDescription || '').trim().slice(0, 160),
  };
  const res = await writeGitHubJsonFile(
    `content/reviews/${slug}.json`,
    normalized,
    `Update review via Muse CMS: ${slug}`,
  );
  triggerSiteRevalidation(['/', '/reviews', `/reviews/${slug}`, '/sitemap.xml']);
  return {
    status: res.action,
    slug,
    url: `${siteConfig.domain}/reviews/${slug}/`,
    commitSha: res.commitSha,
    commitUrl: res.commitUrl,
  };
}

export async function deleteReviewFromGitHub(slugInput: string) {
  const slug = slugify(slugInput);
  const res = await deleteGitHubFile(`content/reviews/${slug}.json`, `Delete review via Muse CMS: ${slug}`);
  triggerSiteRevalidation(['/', '/reviews', `/reviews/${slug}`, '/sitemap.xml']);
  return { status: res.action, slug, commitSha: res.commitSha };
}

/* =========================================================================
   AFFILIATE /order/[slug] REDIRECT LINKS (content/order-links.json)
   ========================================================================= */

export async function getOrderLinksFromGitHub(): Promise<Record<string, string>> {
  const { data } = await readGitHubJsonFile<Record<string, string>>('content/order-links.json');
  return data;
}

export async function upsertOrderLinkToGitHub(slugInput: string, destinationUrl: string) {
  const slug = slugify(slugInput);
  const cleanUrl = destinationUrl.trim();
  if (!slug || !/^https?:\/\//i.test(cleanUrl)) {
    throw new Error('Provide a valid slug and https:// destination URL.');
  }

  const current = await getOrderLinksFromGitHub().catch(() => ({} as Record<string, string>));
  const updated = { ...current, [slug]: cleanUrl };
  const res = await writeGitHubJsonFile(
    'content/order-links.json',
    updated,
    `Update /order/${slug}/ affiliate destination via Muse CMS`,
  );
  return {
    status: 'updated',
    slug,
    shortLink: `/order/${slug}/`,
    destination: cleanUrl,
    commitSha: res.commitSha,
  };
}

export async function deleteOrderLinkFromGitHub(slugInput: string) {
  const slug = slugify(slugInput);
  const current = await getOrderLinksFromGitHub();
  if (!(slug in current)) {
    throw new Error(`Order link "${slug}" not found.`);
  }
  const updated = { ...current };
  delete updated[slug];
  const res = await writeGitHubJsonFile(
    'content/order-links.json',
    updated,
    `Remove /order/${slug}/ affiliate link via Muse CMS`,
  );
  return { status: 'deleted', slug, commitSha: res.commitSha };
}

/* =========================================================================
   SITE SETTINGS & HOMEPAGE CONTENT (content/site-settings.json)
   ========================================================================= */

export async function getSiteSettingsFromGitHub(): Promise<SiteSettings> {
  const { data } = await readGitHubJsonFile<SiteSettings>('content/site-settings.json');
  return data;
}

export async function updateSiteSettingsToGitHub(patch: Partial<SiteSettings>) {
  const current = await getSiteSettingsFromGitHub();
  const updated: SiteSettings = {
    ...current,
    ...patch,
    domain: current.domain,
    domainLabel: current.domainLabel,
  };
  if (patch.description) {
    updated.description = patch.description.trim().slice(0, 160);
  }
  const res = await writeGitHubJsonFile(
    'content/site-settings.json',
    updated,
    'Update site settings & copy via Muse CMS',
  );
  triggerSiteRevalidation(['/', '/about', '/contact', '/booking']);
  return {
    status: 'updated',
    commitSha: res.commitSha,
    settings: updated,
  };
}

export async function getSiteOverviewForMuse() {
  const [blogs, reviews, orderLinks, settings] = await Promise.all([
    listBlogsFromGitHub().catch(() => []),
    listReviewsFromGitHub().catch(() => []),
    getOrderLinksFromGitHub().catch(() => ({})),
    getSiteSettingsFromGitHub().catch(() => siteConfig),
  ]);

  return {
    brand: settings.brandName,
    domain: settings.domain,
    adminPortal: `${settings.domain}/admin/`,
    mcpEndpoint: `${settings.domain}/api/mcp/`,
    totalBlogs: blogs.length,
    totalReviews: reviews.length,
    orderLinks,
    reviews,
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
      'Manage blogs, product reviews, /order/ affiliate links, and clinic homepage content without editing any source code.',
      'Keep metaDescription <= 160 chars and avoid year 2027 in blog dates.',
      'Use /order/<slug>/ inside review officialUrl fields so external affiliate links stay cleanly masked and nofollow sponsored.',
    ],
  };
}
