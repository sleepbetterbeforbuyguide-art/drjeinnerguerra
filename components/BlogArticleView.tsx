import { Fragment } from 'react';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { getRelatedBlogPosts, type BlogPost } from '@/lib/blogPosts';
import { siteConfig } from '@/lib/siteConfig';
import { buildBreadcrumbSchema, buildPublisherSchema } from '@/lib/seo';

function renderRichText(text: string) {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<Fragment key={`t-${lastIndex}`}>{text.slice(lastIndex, match.index)}</Fragment>);
    }
    const label = match[1];
    const href = match[2];
    if (href.startsWith('/')) {
      nodes.push(
        <Link key={`l-${match.index}`} href={href} className="id-color fw-semibold text-decoration-underline">
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a
          key={`e-${match.index}`}
          href={href}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="id-color fw-semibold text-decoration-underline"
        >
          {label}
        </a>,
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`t-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return nodes.length > 0 ? nodes : text;
}

const DEFAULT_REVIEW_CTA_COPY: Record<string, string> = {
  'dentabiome-reviews':
    'Read Dr. Jeinner Guerra’s complete clinical breakdown of DentaBiome—covering postbiotic strains, real buyer complaints, safety notes, competitor comparisons, and 60-day ClickBank refund terms.',
  'provadent-reviews':
    'Explore Dr. Jeinner Guerra’s full clinical evaluation of ProvaDent—ingredient review, BioFresh enzyme blend, pricing, safety notes, and refund terms.',
  'prodentim-reviews':
    'Explore clinical scoring, 3.5B CFU ingredients, side effects, 3 digital bonuses, and official bundle pricing in our full ProDentim review.',
};

export default function BlogArticleView({ post }: { post: BlogPost }) {
  const otherPosts = getRelatedBlogPosts(post, 4);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    articleSection: post.category,
    keywords: post.keywords.join(', '),
    inLanguage: 'en-US',
    image: [`${siteConfig.domain}${post.image}`],
    mainEntityOfPage: `${siteConfig.domain}/blog/${post.slug}/`,
    author: {
      '@type': 'Person',
      '@id': `${siteConfig.domain}/#doctor`,
      name: 'Dr. Jeinner Guerra',
      url: `${siteConfig.domain}/about/`,
    },
    publisher: buildPublisherSchema(),
    datePublished: post.dateIso,
    dateModified: post.updatedDateIso || post.dateIso,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Dental Guides', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <h1 className="wow fadeInUp">{post.title}</h1>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/blog">Dental Guides</Link></li>
                <li className="active">{post.category}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-8">
              <div className="blog-read">
                <div className="post-text">
                  <div className="d-flex align-items-center mb-4">
                    <img
                      src="/images/doctor/dr-jeinner-guerra-avatar-v2.webp"
                      width={44}
                      height={44}
                      className="circle me-3 flex-shrink-0"
                      style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                      alt="Dr. Jeinner Guerra portrait"
                    />
                    <div>
                      <div className="fw-bold text-dark">Reviewed by Dr. Jeinner Guerra</div>
                      <div className="fs-14 text-muted">{post.dateFull} · {siteConfig.languages}</div>
                    </div>
                  </div>

                  <p className="lead">{post.intro}</p>

                  <img
                    src={post.image}
                    width={760}
                    height={428}
                    decoding="async"
                    className="w-100 mb-4 rounded-1"
                    style={{ height: 'auto' }}
                    alt={post.imageAlt}
                  />

                  {post.sections.map((section) => (
                    <div key={section.heading} className="mb-4">
                      <h2 className="h3">{section.heading}</h2>
                      {section.paragraphs.map((para, idx) => (
                        <p key={idx}>{renderRichText(para)}</p>
                      ))}
                      {section.bullets && (
                        <ul className="ul-check mb-3">
                          {section.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{renderRichText(bullet)}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  <div className="p-4 bg-color-op-1 rounded-1 mt-4 mb-4">
                    <h2 className="h4 mb-2">Clinical Takeaway</h2>
                    <p className="mb-0">{post.keyTakeaway}</p>
                  </div>

                  {post.relatedReviewSlug ? (
                    <div className="p-4 bg-dark text-light rounded-1 d-md-flex align-items-center justify-content-between">
                      <div className="mb-3 mb-md-0 me-md-3">
                        <h2 className="h4 mb-1 text-white">Want the Complete Dentist Verdict?</h2>
                        <p className="mb-0 op-8">
                          {post.relatedReviewSummary ||
                            DEFAULT_REVIEW_CTA_COPY[post.relatedReviewSlug] ||
                            DEFAULT_REVIEW_CTA_COPY['prodentim-reviews']}
                        </p>
                      </div>
                      <Link href={`/reviews/${post.relatedReviewSlug}`} className="btn-main flex-shrink-0">
                        <span>{post.relatedReviewLabel || 'Read Full Dentist Review'}</span>
                      </Link>
                    </div>
                  ) : (
                    <div className="p-4 bg-dark text-light rounded-1 d-md-flex align-items-center justify-content-between">
                      <div className="mb-3 mb-md-0 me-md-3">
                        <h2 className="h4 mb-1 text-white">Ready for a Virtual Smile Assessment?</h2>
                        <p className="mb-0 op-8">Send photos for a personalized porcelain veneer or Digital Smile Design review with Dr. Jeinner Guerra&apos;s clinical team.</p>
                      </div>
                      <Link href="/booking" className="btn-main flex-shrink-0">
                        <span>Book Consultation</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="widget widget-post">
                <h2 className="h4">More Patient Guides</h2>
                <ul className="de-bloglist-type-1">
                  {otherPosts.map((item) => (
                    <li key={item.slug}>
                      <div className="d-image">
                        <img src={item.image} width={80} height={54} style={{ objectFit: 'cover' }} alt={item.imageAlt} />
                      </div>
                      <div className="d-content">
                        <Link href={`/blog/${item.slug}`}>
                          <h3 className="h5">{item.title}</h3>
                        </Link>
                        <div className="d-date">{item.dateFull}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="widget widget-text">
                <h2 className="h4">About Dr. Jeinner Guerra</h2>
                <p>
                  Led by Dr. Jeinner Guerra ({siteConfig.instagramHandle}), our dental practice offers general, cosmetic, restorative, orthodontic, gum, pediatric, and emergency dental care—paired with oral health nutrition education and honest product reviews.
                </p>
              </div>

              <div className="widget widget_tags">
                <h2 className="h4">Topics</h2>
                <ul>
                  <li><Link href="/reviews/dentabiome-reviews">DentaBiome Dentist Review</Link></li>
                  <li><Link href="/reviews/prodentim-reviews">ProDentim Dentist Review</Link></li>
                  <li><Link href="/services/cosmetic-dentistry">Porcelain Veneers</Link></li>
                  <li><Link href="/materials">E.max &amp; Zirconia Lab</Link></li>
                  <li><Link href="/services/restorative-dentistry">Oral Rehabilitation</Link></li>
                  <li><Link href="/about">Dr. Jeinner Guerra</Link></li>
                  <li><Link href="/booking">Book Consultation</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
