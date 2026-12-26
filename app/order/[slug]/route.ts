import { NextResponse } from 'next/server';
import fallbackOrderLinks from '@/content/order-links.json';
import { getOrderLinksFromGitHub } from '@/lib/museContentStore';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const key = slug.toLowerCase().trim();

  let links: Record<string, string> = fallbackOrderLinks as Record<string, string>;
  try {
    links = await getOrderLinksFromGitHub();
  } catch {
    // Use bundled JSON fallback cleanly if GitHub API is unreachable or unconfigured
  }

  const destination = links[key];
  if (!destination) {
    return new NextResponse('Product offer not found.', {
      status: 404,
      headers: {
        'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
        'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
      },
    });
  }

  return NextResponse.redirect(destination, {
    status: 302,
    headers: {
      'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet, sponsored',
      'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
      Pragma: 'no-cache',
      Expires: '0',
      'Referrer-Policy': 'no-referrer-when-downgrade',
    },
  });
}
