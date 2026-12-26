import { NextResponse } from 'next/server';
import type { DentalReview } from '@/lib/reviews';
import type { SiteSettings } from '@/lib/siteConfig';
import {
  deleteBlogFromGitHub,
  deleteOrderLinkFromGitHub,
  deleteReviewFromGitHub,
  getBlogFromGitHub,
  getOrderLinksFromGitHub,
  getReviewFromGitHub,
  getSiteOverviewForMuse,
  getSiteSettingsFromGitHub,
  listBlogsFromGitHub,
  listReviewsFromGitHub,
  updateSiteSettingsToGitHub,
  upsertBlogToGitHub,
  upsertOrderLinkToGitHub,
  upsertReviewToGitHub,
  verifyMuseBearerAuth,
  type UpsertBlogInput,
} from '@/lib/museContentStore';

export const dynamic = 'force-dynamic';

const HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
};

export async function GET(request: Request) {
  if (!verifyMuseBearerAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: HEADERS });
  }

  const url = new URL(request.url);
  const kind = url.searchParams.get('kind') || 'overview';
  const slug = url.searchParams.get('slug') || '';

  try {
    if (kind === 'blog' && slug) {
      return NextResponse.json(await getBlogFromGitHub(slug), { headers: HEADERS });
    }
    if (kind === 'blogs') {
      return NextResponse.json({ blogs: await listBlogsFromGitHub() }, { headers: HEADERS });
    }
    if (kind === 'review' && slug) {
      return NextResponse.json(await getReviewFromGitHub(slug), { headers: HEADERS });
    }
    if (kind === 'reviews') {
      return NextResponse.json({ reviews: await listReviewsFromGitHub() }, { headers: HEADERS });
    }
    if (kind === 'orderLinks') {
      return NextResponse.json({ orderLinks: await getOrderLinksFromGitHub() }, { headers: HEADERS });
    }
    if (kind === 'siteSettings') {
      return NextResponse.json({ settings: await getSiteSettingsFromGitHub() }, { headers: HEADERS });
    }

    const [overview, blogs, reviews, orderLinks, settings] = await Promise.all([
      getSiteOverviewForMuse(),
      listBlogsFromGitHub(),
      listReviewsFromGitHub(),
      getOrderLinksFromGitHub(),
      getSiteSettingsFromGitHub(),
    ]);
    return NextResponse.json({ overview, blogs, reviews, orderLinks, settings }, { headers: HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load content' },
      { status: 500, headers: HEADERS },
    );
  }
}

export async function POST(request: Request) {
  if (!verifyMuseBearerAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: HEADERS });
  }

  try {
    const body = (await request.json()) as { kind: string; payload: Record<string, unknown> };
    if (body.kind === 'blog') {
      return NextResponse.json(await upsertBlogToGitHub(body.payload as unknown as UpsertBlogInput), { headers: HEADERS });
    }
    if (body.kind === 'review') {
      return NextResponse.json(await upsertReviewToGitHub(body.payload as unknown as DentalReview), { headers: HEADERS });
    }
    if (body.kind === 'orderLink') {
      return NextResponse.json(
        await upsertOrderLinkToGitHub(String(body.payload.slug || ''), String(body.payload.destination || '')),
        { headers: HEADERS },
      );
    }
    if (body.kind === 'siteSettings') {
      return NextResponse.json(await updateSiteSettingsToGitHub(body.payload as Partial<SiteSettings>), { headers: HEADERS });
    }
    return NextResponse.json({ error: `Unknown kind: ${body.kind}` }, { status: 400, headers: HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Save failed' },
      { status: 400, headers: HEADERS },
    );
  }
}

export async function DELETE(request: Request) {
  if (!verifyMuseBearerAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: HEADERS });
  }

  try {
    const url = new URL(request.url);
    const kind = url.searchParams.get('kind') || '';
    const slug = url.searchParams.get('slug') || '';

    if (kind === 'blog') {
      return NextResponse.json(await deleteBlogFromGitHub(slug), { headers: HEADERS });
    }
    if (kind === 'review') {
      return NextResponse.json(await deleteReviewFromGitHub(slug), { headers: HEADERS });
    }
    if (kind === 'orderLink') {
      return NextResponse.json(await deleteOrderLinkFromGitHub(slug), { headers: HEADERS });
    }
    return NextResponse.json({ error: 'Invalid kind or slug' }, { status: 400, headers: HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Delete failed' },
      { status: 400, headers: HEADERS },
    );
  }
}
