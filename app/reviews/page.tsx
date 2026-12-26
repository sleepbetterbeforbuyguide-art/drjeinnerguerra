import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ReviewsHubClient from '@/components/ReviewsHubClient';
import { dentalReviews } from '@/lib/reviews';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dental Supplement Reviews by Dr. Jeinner Guerra',
  description:
    'Clinician-evaluated reviews of ProDentim, DentaBiome, and ProvaDent covering ingredients, porcelain veneer safety, daily pricing, and gum care.',
  path: '/reviews',
  keywords: [
    'dental supplement reviews',
    'ProDentim review',
    'DentaBiome review',
    'ProvaDent review',
    'oral probiotics veneer safety',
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
                  src="/images/doctor/dr-jeinner-guerra-studio.webp"
                  width={800}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="rounded-1 w-100"
                  style={{ maxWidth: '130px', height: 'auto', aspectRatio: '20 / 27', objectFit: 'cover', objectPosition: 'center top' }}
                  alt="Dr. Jeinner Guerra studio portrait in clinical coat"
                />
              </div>
              <div className="col-md-10">
                <div className="subtitle id-color mb-1">Cosmetic &amp; Restorative Perspective</div>
                <h2 className="fs-24 mb-2">How Dr. Jeinner Guerra Evaluates Oral Supplements</h2>
                <p className="mb-0">
                  Every supplement review on this site is evaluated through clinical dentistry—comparing ingredient-level PubMed and NIH literature, daily oral hygiene fit, and compatibility with <strong>porcelain veneers, composite bonding, and natural tooth enamel</strong>.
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
