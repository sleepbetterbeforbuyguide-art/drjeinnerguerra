import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ReviewsHubClient from '@/components/ReviewsHubClient';
import { dentalReviews } from '@/lib/reviews';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dental Supplement & Oral Care Reviews — Reviewed by Dr. Jeinner Guerra',
  description:
    'Clinician-evaluated 2027 reviews of oral probiotics and dental care supplements—covering ingredient science, porcelain veneer & enamel safety, pricing, and honest limitations.',
  path: '/reviews',
  keywords: [
    'dental supplement reviews',
    'ProDentim dentist review',
    'oral probiotics veneer safety',
    'Dr. Jeinner Guerra product reviews',
  ],
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Dental Reviews', path: '/reviews' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">Evidence-Based Oral Health Evaluations</div>
              <h1 className="wow fadeInUp">Dental Supplement Reviews</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Dental Reviews</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="bg-color-op-1 rounded-1 p-4 mb-5">
            <div className="row g-3 align-items-center">
              <div className="col-md-2 text-center">
                <img
                  src="/images/doctor/dr-jeinner-guerra.jpg"
                  loading="lazy"
                  decoding="async"
                  className="rounded-1 w-100"
                  style={{ maxWidth: '110px', aspectRatio: '1 / 1', objectFit: 'cover' }}
                  alt="Dr. Jeinner Guerra"
                />
              </div>
              <div className="col-md-10">
                <div className="subtitle id-color mb-1">Cosmetic &amp; Restorative Perspective</div>
                <h2 className="fs-24 mb-2">How Dr. Jeinner Guerra Evaluates Oral Supplements</h2>
                <p className="mb-2">
                  Every supplement review on this site is filtered through clinical dentistry—comparing ingredient-level PubMed evidence against finished-product gaps, and testing compatibility with <strong>porcelain veneers, composite bonding, and natural tooth enamel</strong>.
                </p>
                <p className="fs-13 text-muted mb-0">
                  <strong>Editorial &amp; Affiliate Disclosure:</strong> Educational evaluations do not replace in-person dental exams or X-rays. If you purchase through an official product link on our review pages, our practice may earn a small referral commission at no extra cost to you.
                </p>
              </div>
            </div>
          </div>

          <ReviewsHubClient reviews={dentalReviews} />
        </div>
      </section>
    </>
  );
}
