import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { dentalServiceCategories } from '@/lib/dentalServices';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Complete Dental Services & Care | Dr. Jeinner Guerra',
  absoluteTitle: true,
  description:
    'Explore all 10 dental service categories: general, cosmetic, restorative, orthodontics, gum care, pediatric, oral surgery, wellness, nutrition & reviews.',
  path: '/services',
  keywords: [
    'dental services Dr. Jeinner Guerra',
    'general cosmetic restorative dentistry',
    'gum periodontal pediatric oral surgery',
    'oral health nutrition and product reviews',
  ],
});

export default function Services() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Dental Services', path: '/services' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">Comprehensive Care &amp; Patient Education</div>
              <h1 className="wow fadeInUp">Dental Services</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Dental Services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 justify-content-center mb-5">
            <div className="col-lg-9 text-center">
              <div className="subtitle id-color mb-2">10 Care &amp; Education Pillars</div>
              <h2 className="mb-3">Complete Clinical Treatments, Preventive Wellness &amp; Reviews</h2>
              <p className="mb-0 text-muted">
                From routine preventive cleanings and porcelain veneers to periodontal therapy, urgent oral surgery, dental nutrition guidance, and honest product evaluations—explore every service offered by Dr. Jeinner Guerra&apos;s clinic.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {dentalServiceCategories.map((cat) => (
              <div key={cat.slug} className="col-lg-6">
                <div className="bg-light rounded-1 border p-4 h-100 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                    <div>
                      <div className="fs-13 fw-bold id-color text-uppercase mb-1">{cat.subtitle}</div>
                      <h3 className="h4 mb-0">
                        <Link href={cat.href} className="text-dark">{cat.title}</Link>
                      </h3>
                    </div>
                    <span
                      className="bg-color text-white rounded-1 d-inline-flex align-items-center justify-content-center flex-shrink-0"
                      style={{ width: '44px', height: '44px' }}
                    >
                      <i className={cat.iconClass}></i>
                    </span>
                  </div>

                  <p className="fs-14 text-muted mb-3">{cat.heroSummary}</p>

                  <ul className="list-unstyled row g-2 mb-4 fs-14">
                    {cat.treatments.map((item) => (
                      <li key={item.name} className="col-sm-6 d-flex align-items-start gap-2">
                        <i className="fa fa-check-circle text-success mt-1 flex-shrink-0"></i>
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <Link className="btn-plus" href={cat.href}>
                      <i className="fa fa-plus"></i>
                      <span>Explore {cat.shortLabel}</span>
                    </Link>
                    {cat.ctaHref && cat.ctaLabel && (
                      <Link href={cat.ctaHref} className="fs-14 fw-600 id-color">
                        {cat.ctaLabel} <i className="fa fa-arrow-right ms-1"></i>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-color text-light pt-50 pb-50">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-8">
              <h2 className="mb-1 fs-32">Looking for Ceramic Lab Materials or Product Reviews?</h2>
              <p className="mb-0">
                Explore our E.max &amp; zirconia lab standards or browse independent dental supplement evaluations before your visit.
              </p>
            </div>
            <div className="col-md-4 text-md-end d-flex flex-wrap gap-2 justify-content-md-end">
              <Link className="btn-main btn-line" href="/materials">
                <span>Ceramic Lab</span>
              </Link>
              <Link className="btn-main btn-line" href="/booking">
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
