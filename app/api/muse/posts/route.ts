import { NextResponse } from 'next/server';
import {
  deleteBlogFromGitHub,
  getBlogFromGitHub,
  getSiteOverviewForMuse,
  listBlogsFromGitHub,
  upsertBlogToGitHub,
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

  try {
    const url = new URL(request.url);
    const slug = url.searchParams.get('slug');
    const overview = url.searchParams.get('overview');

    if (overview === '1') {
      return NextResponse.json(getSiteOverviewForMuse(), { headers: HEADERS });
    }
    if (slug) {
      const post = await getBlogFromGitHub(slug);
      return NextResponse.json(post, { headers: HEADERS });
    }

    const posts = await listBlogsFromGitHub();
    return NextResponse.json({ total: posts.length, posts }, { headers: HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch blog data' },
      { status: 500, headers: HEADERS },
    );
  }
}

export async function POST(request: Request) {
  if (!verifyMuseBearerAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: HEADERS });
  }

  try {
    const body = (await request.json()) as UpsertBlogInput;
    const result = await upsertBlogToGitHub(body);
    return NextResponse.json(result, { status: 200, headers: HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save blog post' },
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
    const slug = url.searchParams.get('slug') || '';
    const result = await deleteBlogFromGitHub(slug);
    return NextResponse.json(result, { status: 200, headers: HEADERS });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to delete blog post' },
      { status: 400, headers: HEADERS },
    );
  }
}
