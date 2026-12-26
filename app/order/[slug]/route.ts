import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const ORDER_DESTINATIONS: Record<string, string> = {
  prodentim: 'https://df48abid31upami9xbtb0nw8fe.hop.clickbank.net/',
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const key = slug.toLowerCase().trim();
  const destination = ORDER_DESTINATIONS[key];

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
