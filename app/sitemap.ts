import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blogPosts';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about/',
    '/dentists/',
    '/services/',
    '/services/cosmetic-dentistry/',
    '/services/restorative-dentistry/',
    '/services/general-dentistry/',
    '/services/orthodontics/',
    '/services/preventive-dentistry/',
    '/services/pediatric-dentistry/',
    '/materials/',
    '/courses/',
    '/gallery/',
    '/testimonials/',
    '/faq/',
    '/blog/',
    '/booking/',
    '/contact/',
  ];

  const now = new Date();

  const pageEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/blog/' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteConfig.domain}/blog/${post.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...pageEntries, ...blogEntries];
}
