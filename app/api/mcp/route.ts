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

const SECURITY_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-muse-token, mcp-session-id',
};

const MCP_TOOLS = [
  {
    name: 'get_site_overview',
    description:
      'Inspect clinic info, live reviews, /order/ affiliate links, local WebP/JPG images, and editorial SEO rules.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'list_blogs',
    description: 'List all published blog posts with slugs, titles, categories, ISO dates, and URLs.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'get_blog',
    description: 'Read full JSON content and SEO metadata of a blog post by slug.',
    inputSchema: {
      type: 'object',
      required: ['slug'],
      properties: { slug: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'upsert_blog',
    description: 'Create or update a blog post on drjeinnerguerra.com without touching code.',
    inputSchema: {
      type: 'object',
      required: ['slug', 'title', 'metaDescription', 'excerpt', 'intro', 'sections', 'keyTakeaway'],
      properties: {
        slug: { type: 'string' },
        title: { type: 'string' },
        metaDescription: { type: 'string' },
        keywords: { type: 'array', items: { type: 'string' } },
        category: { type: 'string' },
        readTime: { type: 'string' },
        dateIso: { type: 'string', description: 'YYYY-MM-DD' },
        image: { type: 'string' },
        imageAlt: { type: 'string' },
        relatedReviewSlug: { type: 'string' },
        relatedReviewLabel: { type: 'string' },
        excerpt: { type: 'string' },
        intro: { type: 'string' },
        sections: {
          type: 'array',
          items: {
            type: 'object',
            required: ['heading', 'paragraphs'],
            properties: {
              heading: { type: 'string' },
              paragraphs: { type: 'array', items: { type: 'string' } },
              bullets: { type: 'array', items: { type: 'string' } },
            },
          },
        },
        keyTakeaway: { type: 'string' },
      },
    },
  },
  {
    name: 'delete_blog',
    description: 'Delete a blog post by slug.',
    inputSchema: {
      type: 'object',
      required: ['slug'],
      properties: { slug: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'list_reviews',
    description: 'List all dental supplement reviews on /reviews/ with scores, meta tags, and official links.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'get_review',
    description: 'Read the full JSON structure of a product review by slug (e.g. prodentim-reviews).',
    inputSchema: {
      type: 'object',
      required: ['slug'],
      properties: { slug: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'upsert_review',
    description: 'Create or update a full dental supplement review JSON without editing TypeScript code.',
    inputSchema: {
      type: 'object',
      required: ['slug', 'productName', 'headline'],
      properties: {
        review: { type: 'object', description: 'Complete DentalReview JSON payload' },
        slug: { type: 'string' },
        productName: { type: 'string' },
        headline: { type: 'string' },
      },
    },
  },
  {
    name: 'delete_review',
    description: 'Delete a product review by slug.',
    inputSchema: {
      type: 'object',
      required: ['slug'],
      properties: { slug: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'list_order_links',
    description: 'List all /order/[slug]/ affiliate redirect mappings cleanly.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'upsert_order_link',
    description: 'Create or update a /order/<slug>/ 302 affiliate HopLink destination immediately (no rebuild required).',
    inputSchema: {
      type: 'object',
      required: ['slug', 'destination'],
      properties: {
        slug: { type: 'string', description: 'e.g. prodentim' },
        destination: { type: 'string', description: 'Full https:// affiliate destination URL' },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'delete_order_link',
    description: 'Remove an /order/<slug>/ affiliate link.',
    inputSchema: {
      type: 'object',
      required: ['slug'],
      properties: { slug: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'get_site_settings',
    description: 'Read editable homepage headlines, clinic phone, WhatsApp, email, address, hours, and SEO description.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'update_site_settings',
    description: 'Update homepage headlines, clinic contact info, hours, or site SEO description without touching code.',
    inputSchema: {
      type: 'object',
      properties: {
        heroHeadline: { type: 'string' },
        heroSubtitle: { type: 'string' },
        aboutHeadline: { type: 'string' },
        aboutSummary: { type: 'string' },
        description: { type: 'string' },
        phone: { type: 'string' },
        whatsappUrl: { type: 'string' },
        email: { type: 'string' },
        hours: { type: 'string' },
        address: { type: 'string' },
      },
    },
  },
];

function jsonRpcError(id: unknown, code: number, message: string, status = 200) {
  return NextResponse.json(
    { jsonrpc: '2.0', id: id ?? null, error: { code, message } },
    { status, headers: SECURITY_HEADERS },
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: SECURITY_HEADERS });
}

export async function GET(request: Request) {
  if (!verifyMuseBearerAuth(request)) {
    return NextResponse.json(
      { error: 'Unauthorized. Provide Authorization: Bearer <MUSE_API_SECRET>.' },
      { status: 401, headers: SECURITY_HEADERS },
    );
  }
  return NextResponse.json(
    {
      name: 'drjeinnerguerra-muse-cms',
      protocol: 'MCP Streamable HTTP (JSON-RPC 2.0)',
      tools: MCP_TOOLS.map((t) => t.name),
    },
    { status: 200, headers: SECURITY_HEADERS },
  );
}

export async function POST(request: Request) {
  if (!verifyMuseBearerAuth(request)) {
    return NextResponse.json(
      { jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Unauthorized Bearer token' } },
      { status: 401, headers: SECURITY_HEADERS },
    );
  }

  let body: { jsonrpc?: string; id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return jsonRpcError(null, -32700, 'Invalid JSON payload', 400);
  }

  const { id, method, params = {} } = body;

  if (method === 'notifications/initialized') {
    return new NextResponse(null, { status: 202, headers: SECURITY_HEADERS });
  }
  if (method === 'ping') {
    return NextResponse.json({ jsonrpc: '2.0', id, result: {} }, { headers: SECURITY_HEADERS });
  }
  if (method === 'initialize') {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-03-26',
          capabilities: { tools: {} },
          serverInfo: { name: 'drjeinnerguerra-muse-cms', version: '2.0.0' },
        },
      },
      { headers: SECURITY_HEADERS },
    );
  }
  if (method === 'tools/list') {
    return NextResponse.json(
      { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } },
      { headers: SECURITY_HEADERS },
    );
  }

  if (method === 'tools/call') {
    const toolName = String(params.name || '');
    const args = (params.arguments || {}) as Record<string, unknown>;

    try {
      let data: unknown;
      switch (toolName) {
        case 'get_site_overview':
          data = await getSiteOverviewForMuse();
          break;
        case 'list_blogs':
          data = await listBlogsFromGitHub();
          break;
        case 'get_blog':
          data = await getBlogFromGitHub(String(args.slug || ''));
          break;
        case 'upsert_blog':
          data = await upsertBlogToGitHub(args as unknown as UpsertBlogInput);
          break;
        case 'delete_blog':
          data = await deleteBlogFromGitHub(String(args.slug || ''));
          break;
        case 'list_reviews':
          data = await listReviewsFromGitHub();
          break;
        case 'get_review':
          data = await getReviewFromGitHub(String(args.slug || ''));
          break;
        case 'upsert_review':
          data = await upsertReviewToGitHub((args.review || args) as unknown as DentalReview);
          break;
        case 'delete_review':
          data = await deleteReviewFromGitHub(String(args.slug || ''));
          break;
        case 'list_order_links':
          data = await getOrderLinksFromGitHub();
          break;
        case 'upsert_order_link':
          data = await upsertOrderLinkToGitHub(String(args.slug || ''), String(args.destination || ''));
          break;
        case 'delete_order_link':
          data = await deleteOrderLinkFromGitHub(String(args.slug || ''));
          break;
        case 'get_site_settings':
          data = await getSiteSettingsFromGitHub();
          break;
        case 'update_site_settings':
          data = await updateSiteSettingsToGitHub(args as Partial<SiteSettings>);
          break;
        default:
          return jsonRpcError(id, -32601, `Unknown tool: ${toolName}`);
      }

      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] },
        },
        { headers: SECURITY_HEADERS },
      );
    } catch (error) {
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            isError: true,
            content: [{ type: 'text', text: error instanceof Error ? error.message : 'Tool execution error' }],
          },
        },
        { headers: SECURITY_HEADERS },
      );
    }
  }

  return jsonRpcError(id, -32601, `Method not found: ${method || 'unknown'}`);
}
