import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export interface PageSeoInput {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
}

export function normalizeCanonicalUrl(path: string): string {
  if (!path || path === '/') {
    return `${siteConfig.domain}/`;
  }
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`;
  const withTrailingSlash = withLeadingSlash.endsWith('/')
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
  return `${siteConfig.domain}${withTrailingSlash}`;
}

export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  keywords,
  type = 'website',
}: PageSeoInput): Metadata {
  const canonicalUrl = normalizeCanonicalUrl(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    authors: [{ name: 'Dr. Jeinner Guerra', url: `${siteConfig.domain}/about/` }],
    creator: 'Dr. Jeinner Guerra',
    publisher: siteConfig.brandName,
    alternates: {
      canonical: canonicalUrl,
    },
    ...(type === 'article'
      ? {
          other: {
            'article:publisher': `${siteConfig.domain}/`,
            'article:author': 'Dr. Jeinner Guerra',
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brandName,
      type,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function buildPublisherSchema() {
  return {
    '@type': 'Organization',
    '@id': `${siteConfig.domain}/#clinic`,
    name: siteConfig.brandName,
    url: `${siteConfig.domain}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${siteConfig.domain}/images/brand-logo-dark.png`,
    },
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: [siteConfig.instagramUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Centro empresarial Las Americas III, Cl. 77 #59-35, Nte. Centro Historico',
      addressLocality: 'Barranquilla',
      addressRegion: 'Atlántico',
      addressCountry: 'CO',
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: normalizeCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name,
    description,
    procedureType: serviceType,
    url: normalizeCanonicalUrl(path),
    performer: {
      '@id': `${siteConfig.domain}/#clinic`,
    },
    bodyLocation: 'Teeth and Oral Cavity',
  };
}
