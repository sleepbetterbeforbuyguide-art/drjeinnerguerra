import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Allow AI search & real-time assistant citation bots to read pages & llms.txt,
        // while keeping /images/ off-limits.
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/images/', '/order', '/order/', '/go/', '/api/', '/admin', '/admin/'],
      },
      {
        // Block bulk AI model-training crawlers and automated data/image scrapers.
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'anthropic-ai',
          'CCBot',
          'Google-Extended',
          'Bytespider',
          'Amazonbot',
          'Applebot-Extended',
          'FacebookBot',
          'Meta-ExternalAgent',
          'Meta-ExternalFetcher',
          'ImagesiftBot',
          'Diffbot',
          'Omgilibot',
          'Scrapy',
        ],
        disallow: ['/'],
      },
      {
        // Standard search engines index pages & guides normally; images remain protected via X-Robots-Tag.
        userAgent: '*',
        allow: '/',
        disallow: ['/order', '/order/', '/go/', '/api/', '/admin', '/admin/'],
      },
    ],
    sitemap: `${siteConfig.domain}/sitemap.xml`,
  };
}
