import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blogPosts';
import { dentalReviews } from '@/lib/reviews';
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
    '/materials/',
    '/reviews/',
    '/courses/',
    '/gallery/',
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
    lastModified: new Date(post.dateIso),
    changeFrequency: 'monthly',
    priority: 0.78,
  }));

  const reviewEntries: MetadataRoute.Sitemap = dentalReviews.map((review) => ({
    url: `${siteConfig.domain}/reviews/${review.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...pageEntries, ...reviewEntries, ...blogEntries];
}
