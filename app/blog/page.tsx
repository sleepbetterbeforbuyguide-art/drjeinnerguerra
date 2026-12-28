import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { blogPosts } from '@/lib/blogPosts';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dental Blog — Veneers & Oral Probiotic Guides',
  absoluteTitle: true,
  description:
    'Evidence-based dental guides by Dr. Jeinner Guerra covering porcelain veneers, Digital Smile Design, oral microbiome health, and ProDentim safety tips.',
  path: '/blog',
  keywords: [
    'porcelain veneers guide',
    'ultra-thin veneers patient education',
    'ProDentim dental guides',
    'E.max vs zirconia veneers',
    'oral microbiome daily care',
  ],
});

export default function Blog() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">Patient Education &amp; Guides</div>
              <h1 className="wow fadeInUp">Smile Design &amp; Veneer Guides</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Blog</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 gy-5">
            {blogPosts.map((post) => (
              <div key={post.slug} className="col-lg-4 col-md-6">
                <div className="overflow-hidden h-100 d-flex flex-column">
                  <div className="relative">
                    <div className="abs z-2 bg-color rounded-2 text-white p-3 pb-2 m-4 text-center fw-600">
                      <div className="fs-36 mb-0 lh-1 fw-bold">{post.dateDay}</div>
                      <span>{post.dateMonth}</span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <span className="visually-hidden">{post.title}</span>
                      <img
                        src={post.image}
                        width={760}
                        height={428}
                        decoding="async"
                        className="rounded-1 w-100"
                        style={{ height: '240px', objectFit: 'cover' }}
                        alt={post.imageAlt}
                      />
                    </Link>
                  </div>

                  <div className="pt-4 d-flex flex-column flex-grow-1">
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="h4 mb-2">{post.title}</h2>
                    </Link>
                    <p className="mb-3 op-8">{post.excerpt}</p>
                    <div className="mt-auto">
                      <img
                        src="/images/doctor/dr-jeinner-guerra-avatar-v2.webp"
                        width={20}
                        height={20}
                        decoding="async"
                        className="w-20px me-2 circle"
                        alt="Dr. Jeinner Guerra portrait"
                      />
                      <div className="d-inline fs-14 me-3">{post.dateFull}</div>
                      <div className="d-inline fs-14">
                        <i className="icofont-tags id-color me-2"></i>
                        {post.category}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
