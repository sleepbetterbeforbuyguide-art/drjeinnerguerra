import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blogPosts';
import { dentalReviews } from '@/lib/reviews';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/about/',
    '/dentists/',
    '/services/',
    '/services/general-dentistry/',
    '/services/cosmetic-dentistry/',
    '/services/restorative-dentistry/',
    '/services/orthodontics/',
    '/services/preventive-dentistry/',
    '/services/gum-periodontal-care/',
    '/services/pediatric-dentistry/',
    '/services/oral-surgery-emergency-care/',
    '/services/oral-health-wellness/',
    '/services/dental-health-nutrition/',
    '/services/dental-products-reviews/',
    '/materials/',
    '/reviews/',
    '/blog/',
    '/booking/',
    '/contact/',
  ];

  // Static pages par fake "aaj ki" lastmod nahi lagate — Google us signal ko
  // ignore karna seekh jata hai. Content pages ki real dates neeche hain.
  const pageEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    changeFrequency: route === '/' || route === '/blog/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteConfig.domain}/blog/${post.slug}/`,
    lastModified: new Date(post.updatedDateIso || post.dateIso),
    changeFrequency: 'monthly',
    priority: 0.78,
  }));

  const reviewEntries: MetadataRoute.Sitemap = dentalReviews.map((review) => ({
    url: `${siteConfig.domain}/reviews/${review.slug}/`,
    ...(review.updatedDateIso || review.publishedDateIso
      ? { lastModified: new Date((review.updatedDateIso || review.publishedDateIso) as string) }
      : {}),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...pageEntries, ...reviewEntries, ...blogEntries];
}
