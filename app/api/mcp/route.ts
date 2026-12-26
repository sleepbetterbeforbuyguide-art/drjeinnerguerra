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
      'Inspect clinic metadata, live supplement reviews (like ProDentim), allowed local WebP/JPG image paths, and editorial SEO rules.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'list_blogs',
    description: 'List all published blog posts on drjeinnerguerra.com with slugs, titles, categories, ISO dates, and URLs.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'get_blog',
    description: 'Read the full JSON content, SEO metadata, sections, and internal links of a specific blog post by slug.',
    inputSchema: {
      type: 'object',
      required: ['slug'],
      properties: {
        slug: { type: 'string', description: 'URL slug of the blog post' },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'upsert_blog',
    description:
      'Create or update an original SEO-optimized blog post on drjeinnerguerra.com. Commits to GitHub and triggers automatic Vercel deployment.',
    inputSchema: {
      type: 'object',
      required: ['slug', 'title', 'metaDescription', 'excerpt', 'intro', 'sections', 'keyTakeaway'],
      properties: {
        slug: { type: 'string', description: 'URL-friendly lowercase slug (e.g. prodentim-vs-gum-mouthwash)' },
        title: { type: 'string', description: 'SEO headline (50-65 characters recommended)' },
        metaDescription: { type: 'string', description: 'Concise SERP description (max 160 chars)' },
        keywords: { type: 'array', items: { type: 'string' } },
        category: { type: 'string', description: 'e.g. Oral Probiotics, Porcelain Veneers, Smile Design' },
        readTime: { type: 'string', description: 'e.g. 5 min read' },
        dateIso: { type: 'string', description: 'Publish date in YYYY-MM-DD format' },
        image: { type: 'string', description: 'Approved path from get_site_overview.availableImages' },
        imageAlt: { type: 'string', description: 'Natural descriptive alt text without keyword stuffing' },
        relatedReviewSlug: { type: 'string', description: 'Optional review slug to link back to (e.g. prodentim-reviews)' },
        relatedReviewLabel: { type: 'string', description: 'Anchor CTA text for linking to related review' },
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
    description: 'Delete a blog post from drjeinnerguerra.com by slug via GitHub commit.',
    inputSchema: {
      type: 'object',
      required: ['slug'],
      properties: {
        slug: { type: 'string', description: 'Slug of the blog post to delete' },
      },
      additionalProperties: false,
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
          serverInfo: {
            name: 'drjeinnerguerra-muse-cms',
            version: '1.0.0',
          },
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
          data = getSiteOverviewForMuse();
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
        default:
          return jsonRpcError(id, -32601, `Unknown tool: ${toolName}`);
      }

      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
          },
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
