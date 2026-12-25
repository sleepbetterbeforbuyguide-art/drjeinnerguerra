import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { blogPosts, type BlogPost } from '@/lib/blogPosts';
import { siteConfig } from '@/lib/siteConfig';
import { buildBreadcrumbSchema } from '@/lib/seo';

export default function BlogArticleView({ post }: { post: BlogPost }) {
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 4);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    articleSection: post.category,
    keywords: post.keywords.join(', '),
    inLanguage: 'en-US',
    mainEntityOfPage: `${siteConfig.domain}/blog/${post.slug}/`,
    author: {
      '@type': 'Person',
      name: 'Dr. Jeinner Guerra',
      url: `${siteConfig.domain}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: `${siteConfig.domain}/`,
    },
    datePublished: post.dateFull,
    dateModified: post.dateFull,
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
              <div className="subtitle mb-2">{post.category} · {post.readTime}</div>
              <h1 className="wow fadeInUp">{post.title}</h1>
              <div className="border-bottom my-3"></div>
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
          <div className="row gx-5">
            <div className="col-lg-8">
              <div className="blog-read">
                <div className="post-text">
                  <div className="d-flex align-items-center mb-4">
                    <img
                      src="/images/doctor/dr-jeinner-guerra.jpg"
                      className="w-50px circle me-3"
                      alt="Dr. Jeinner Guerra"
                    />
                    <div>
                      <div className="fw-bold text-dark">Reviewed by Dr. Jeinner Guerra</div>
                      <div className="fs-14 text-muted">{post.dateFull} · {siteConfig.languages}</div>
                    </div>
                  </div>

                  <p className="lead">{post.intro}</p>

                  <img
                    src={post.image}
                    className="w-100 mb-4 rounded-1"
                    alt={post.title}
                  />

                  {post.sections.map((section) => (
                    <div key={section.heading} className="mb-4">
                      <h3>{section.heading}</h3>
                      {section.paragraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                      {section.bullets && (
                        <ul className="ul-check mb-3">
                          {section.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  <div className="p-4 bg-color-op-1 rounded-1 mt-4 mb-4">
                    <h4 className="mb-2">Clinical Takeaway</h4>
                    <p className="mb-0">{post.keyTakeaway}</p>
                  </div>

                  <div className="p-4 bg-dark text-light rounded-1 d-md-flex align-items-center justify-content-between">
                    <div className="mb-3 mb-md-0 me-md-3">
                      <h4 className="mb-1 text-white">Ready for a Virtual Smile Assessment?</h4>
                      <p className="mb-0 op-8">Send photos for a personalized porcelain veneer or Digital Smile Design review with Dr. Jeinner Guerra&apos;s bilingual team.</p>
                    </div>
                    <Link href="/booking" className="btn-main flex-shrink-0">
                      <span>Book Consultation</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="widget widget-post">
                <h4>More Patient Guides</h4>
                <ul className="de-bloglist-type-1">
                  {otherPosts.map((item) => (
                    <li key={item.slug}>
                      <div className="d-image">
                        <img src={item.image} alt={item.title} />
                      </div>
                      <div className="d-content">
                        <Link href={`/blog/${item.slug}`}>
                          <h4>{item.title}</h4>
                        </Link>
                        <div className="d-date">{item.dateFull}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="widget widget-text">
                <h4>About Dr. Jeinner Guerra</h4>
                <p>
                  Dr. Jeinner Guerra ({siteConfig.instagramHandle}) specializes in ultra-thin porcelain veneers (lentes cerámicos), Digital Smile Design, and oral rehabilitation—supporting patients from the USA and worldwide in English and Español.
                </p>
              </div>

              <div className="widget widget_tags">
                <h4>Topics</h4>
                <ul>
                  <li><Link href="/services/cosmetic-dentistry">Porcelain Veneers</Link></li>
                  <li><Link href="/blog/what-are-lentes-ceramicos-ultra-thin-veneers-guide">Lentes Cerámicos</Link></li>
                  <li><Link href="/blog/digital-smile-design-3d-mockup-preview-before-veneers">Digital Smile Design</Link></li>
                  <li><Link href="/blog/flying-from-usa-for-porcelain-veneers-5-to-7-day-timeline">USA Patient Guide</Link></li>
                  <li><Link href="/services/restorative-dentistry">Oral Rehabilitation</Link></li>
                  <li><Link href="/gallery">Smile Gallery</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
