import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { additionalServiceCategories, dentalServiceCategories, getServiceCategoryBySlug } from '@/lib/dentalServices';
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return additionalServiceCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);
  if (!category) return {};

  return buildPageMetadata({
    title: category.metaTitle,
    absoluteTitle: true,
    description: category.metaDescription,
    path: category.href,
    keywords: category.keywords,
  });
}

export default async function DynamicServiceCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);
  if (!category) notFound();

  const relatedCategories = dentalServiceCategories.filter((c) => c.slug !== category.slug).slice(0, 5);

  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: category.title,
          description: category.metaDescription,
          path: category.href,
          serviceType: category.serviceType,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: category.title, path: category.href },
        ])}
      />

      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">{category.subtitle}</div>
              <h1 className="wow fadeInUp">{category.title}</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li className="active">{category.title}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 align-items-center mb-5">
            <div className="col-lg-7">
              <div className="subtitle id-color mb-2">{category.title}</div>
              <h2 className="mb-3">{category.heroHeadline}</h2>
              <p className="mb-4">{category.heroSummary}</p>
              <div className="d-flex flex-wrap gap-2">
                <Link href="/booking" className="btn-main">
                  <span>Book Consultation</span>
                </Link>
                {category.ctaHref && category.ctaLabel && (
                  <Link href={category.ctaHref} className="btn-main btn-line">
                    <span>{category.ctaLabel}</span>
                  </Link>
                )}
              </div>
            </div>
            <div className="col-lg-5">
              <div className="bg-color-op-1 rounded-1 border p-4">
                <h2 className="h5 mb-3">Clinical Care Standards</h2>
                <ul className="ul-check mb-0">
                  {category.clinicalApproach.map((point) => (
                    <li key={point} className="mb-2">{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="row g-3 mb-4">
            <div className="col-lg-12">
              <div className="subtitle id-color mb-1">Services Offered</div>
              <h2 className="mb-3">{category.title} Treatments &amp; Evaluations</h2>
            </div>
            {category.treatments.map((item) => (
              <div key={item.name} className="col-lg-4 col-md-6">
                <div className="bg-light rounded-1 border p-4 h-100 d-flex flex-column">
                  <h3 className="h5 mb-2">
                    <i className="fa fa-check-circle text-success me-2"></i>
                    {item.name}
                  </h3>
                  <p className="fs-14 text-muted mb-0 flex-grow-1">{item.description}</p>
                  {item.href && (
                    <div className="mt-3 pt-2 border-top">
                      <Link href={item.href} className="id-color fw-600 fs-14">
                        Read Clinical Guide <i className="fa fa-arrow-right ms-1"></i>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <div className="subtitle id-color mb-2">Patient Guidance</div>
              <h2 className="mb-4">Common {category.title} Questions</h2>
              <div className="d-flex flex-column gap-3">
                {category.faqs.map((faq) => (
                  <div key={faq.question} className="bg-white rounded-1 border p-4">
                    <h3 className="h5 mb-2">{faq.question}</h3>
                    <p className="mb-0 text-muted">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-5">
              <div className="bg-white rounded-1 border p-4">
                <h2 className="h5 mb-3">Explore More Dental Services</h2>
                <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                  {relatedCategories.map((rel) => (
                    <li key={rel.slug}>
                      <Link href={rel.href} className="text-dark fw-600">
                        <i className="fa fa-angle-right id-color me-2"></i>
                        {rel.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-3 border-top">
                  <Link href="/services" className="btn-main btn-line w-100 text-center">
                    <span>All Dental Services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-color text-light pt-50 pb-50">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-9">
              <h2 className="mb-0 fs-32">Ready to Discuss Your Dental Care Plan?</h2>
              <p className="mb-0">Schedule a bilingual consultation with Dr. Jeinner Guerra’s clinic or explore our patient reviews.</p>
            </div>
            <div className="col-lg-3 text-lg-end">
              <Link className="btn-main fx-slide btn-line" href="/booking">
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
