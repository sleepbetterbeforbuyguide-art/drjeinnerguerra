import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ReviewFaqAccordion from '@/components/ReviewFaqAccordion';
import { blogPosts } from '@/lib/blogPosts';
import type { DentalReview } from '@/lib/reviews';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';

export default function ReviewArticleView({ review }: { review: DentalReview }) {
  const tocItems = [
    { id: 'overview', label: 'Quick Overview' },
    { id: 'triage', label: 'When It Helps vs. Dentist Visit' },
    { id: 'ingredients', label: 'Ingredients & Clinical Evidence' },
    { id: 'veneer-safety', label: 'Porcelain Veneer & Enamel Safety' },
    { id: 'pricing', label: 'Pricing & 60-Day Guarantee' },
    { id: 'pros-cons', label: 'Pros & Cons' },
    { id: 'usage', label: 'How to Use & Timeline' },
    { id: 'comparison', label: `${review.productName} vs. Alternatives` },
    { id: 'verdict', label: 'Clinician Rubric & Verdict' },
    { id: 'faq', label: 'Frequently Asked Questions' },
  ];

  const reviewJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: review.productName,
    description: review.metaDescription,
    category: review.category,
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '158',
      highPrice: '294',
      priceCurrency: 'USD',
      offerCount: '3',
    },
    review: {
      '@type': 'Review',
      name: review.headline,
      reviewBody: review.summary,
      datePublished: '2027-01-15',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.overallScore.toFixed(1),
        bestRating: '5',
        worstRating: '1',
      },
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
      positiveNotes: {
        '@type': 'ItemList',
        itemListElement: review.pros.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p })),
      },
      negativeNotes: {
        '@type': 'ItemList',
        itemListElement: review.cons.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c })),
      },
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: review.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={reviewJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Dental Reviews', path: '/reviews' },
          { name: review.productName, path: `/reviews/${review.slug}` },
        ])}
      />

      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="subtitle mb-2">
                {review.category} · Dentist Evaluation · {review.readTime}
              </div>
              <h1 className="wow fadeInUp">{review.headline}</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/reviews">Dental Reviews</Link></li>
                <li className="active">{review.productName}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              {/* Author & Upfront Transparency Bar */}
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-4 border-bottom">
                <div className="d-flex align-items-center">
                  <img
                    src="/images/doctor/dr-jeinner-guerra.jpg"
                    className="w-50px circle me-3"
                    alt="Dr. Jeinner Guerra"
                  />
                  <div>
                    <div className="fw-bold text-dark">
                      Clinically Reviewed by <Link href="/about" className="id-color">Dr. Jeinner Guerra</Link>
                    </div>
                    <div className="fs-14 text-muted">
                      Updated {review.updatedDate} · Bilingual Practice ({siteConfig.languages})
                    </div>
                  </div>
                </div>
                <div className="bg-color text-white px-3 py-2 rounded-1 fw-bold">
                  Dentist Score: {review.overallScore.toFixed(1)} / 5.0
                </div>
              </div>

              {/* Hero Product Card + Upfront Disclosure */}
              <div className="bg-color-op-1 rounded-1 p-4 mb-4">
                <div className="row g-4 align-items-center">
                  <div className="col-md-5">
                    <div className="bg-white rounded-1 p-3 text-center">
                      <img
                        src={review.image}
                        decoding="async"
                        className="w-100"
                        style={{ maxHeight: '280px', objectFit: 'contain' }}
                        alt={review.imageAlt}
                      />
                    </div>
                  </div>
                  <div className="col-md-7">
                    <div className="subtitle id-color mb-1">Clinical Verdict Summary</div>
                    <h2 className="fs-24 mb-2">{review.verdictTitle}</h2>
                    <p className="mb-3">{review.summary}</p>
                    <div className="d-flex flex-wrap gap-2">
                      <a
                        href={review.officialUrl}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="btn-main"
                      >
                        <span>Visit Official {review.productName} Site</span>
                      </a>
                      <Link href="/booking" className="btn-main btn-line">
                        <span>Ask a Dentist First</span>
                      </Link>
                    </div>
                  </div>
                </div>
                {review.certificationsImage && (
                  <div className="bg-white rounded-1 p-3 mt-3 text-center">
                    <img
                      src={review.certificationsImage}
                      loading="lazy"
                      decoding="async"
                      className="img-fluid"
                      style={{ maxHeight: '72px', objectFit: 'contain' }}
                      alt={review.certificationsImageAlt || `${review.productName} manufacturing certifications`}
                    />
                  </div>
                )}
                <div className="mt-3 pt-3 border-top fs-13 text-muted">
                  <strong>Disclosure &amp; Medical Note:</strong> Our clinic may earn a referral commission at no extra cost to you if you purchase via official links on this page. Supplements do not diagnose, treat, cure, or replace professional dental care.
                </div>
              </div>

              {/* Quick Overview */}
              <div id="overview" className="mb-5">
                <h2 className="mb-3">1. {review.productName} Quick Overview</h2>
                <div className="table-responsive">
                  <table className="table table-bordered bg-white mb-0">
                    <tbody>
                      {review.quickOverview.map((row) => (
                        <tr key={row.label}>
                          <th className="bg-light text-dark" style={{ width: '34%' }}>{row.label}</th>
                          <td>{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Triage Section */}
              <div id="triage" className="mb-5">
                <h2 className="mb-3">2. Should You Try an Oral Probiotic or See a Dentist?</h2>
                <p className="mb-3">
                  Before spending money on any oral supplement, match your situation against clinical red flags. Probiotics only support healthy flora—they never fix cavities, tartar, or gum pockets.
                </p>
                <div className="row g-3">
                  {review.triageItems.map((item) => (
                    <div key={item.scenario} className="col-md-4">
                      <div className="bg-light p-4 rounded-1 h-100 d-flex flex-column border">
                        <h4 className="fs-18 mb-2">{item.scenario}</h4>
                        <p className="fs-14 mb-3 flex-grow-1">{item.guidance}</p>
                        <Link href={item.actionHref} className="btn-plus mt-auto">
                          <i className="fa fa-plus"></i>
                          <span>{item.actionLabel}</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ingredients & Clinical Evidence */}
              <div id="ingredients" className="mb-5">
                <h2 className="mb-3">3. Ingredient Breakdown &amp; Clinical Evidence</h2>
                <div className="table-responsive mb-3">
                  <table className="table table-bordered bg-white mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th>Ingredient</th>
                        <th>Role / Blend Share</th>
                        <th>How It Supports Oral Care</th>
                        <th>Dentist Watchout</th>
                      </tr>
                    </thead>
                    <tbody>
                      {review.ingredients.map((ing) => (
                        <tr key={ing.name}>
                          <td className="fw-bold text-dark">{ing.name}</td>
                          <td>{ing.doseOrRole}</td>
                          <td>
                            <div>{ing.mechanism}</div>
                            <small className="id-color fw-600">{ing.evidenceLevel}</small>
                          </td>
                          <td>{ing.watchout}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="bg-color-op-1 p-4 rounded-1">
                  <div className="row g-4 align-items-center">
                    {review.blendImage && (
                      <div className="col-md-4">
                        <img
                          src={review.blendImage}
                          loading="lazy"
                          decoding="async"
                          className="w-100 rounded-1 bg-white p-2"
                          style={{ maxHeight: '190px', objectFit: 'contain' }}
                          alt={review.blendImageAlt || `${review.productName} proprietary ingredient blend`}
                        />
                      </div>
                    )}
                    <div className={review.blendImage ? 'col-md-8' : 'col-12'}>
                      <h4 className="fs-18 mb-2">Proprietary Blend &amp; Label Transparency Note</h4>
                      <p className="mb-0">{review.proprietaryBlendNote}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Unique Cosmetic Dentist Veneer & Enamel Safety */}
              <div id="veneer-safety" className="mb-5 bg-light p-40 rounded-1 border">
                <div className="subtitle id-color mb-2">Cosmetic Dentistry Perspective</div>
                <h2 className="mb-3">4. Is {review.productName} Safe for Porcelain Veneers &amp; Enamel?</h2>
                <p className="mb-3">{review.veneerAndEnamelSafety.summary}</p>
                <ul className="ul-check mb-0">
                  {review.veneerAndEnamelSafety.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>

              {/* Pricing & Guarantee */}
              <div id="pricing" className="mb-5">
                <h2 className="mb-3">5. Pricing Packages &amp; 60-Day Refund Policy</h2>
                <div className="row g-3 mb-4">
                  {review.pricingTiers.map((tier) => (
                    <div key={tier.tier} className="col-md-4">
                      <div
                        className={`p-4 rounded-1 h-100 d-flex flex-column text-center border ${
                          tier.recommended ? 'bg-color-op-1 border-primary' : 'bg-light'
                        }`}
                      >
                        <div className="subtitle id-color mb-1">{tier.tier}</div>
                        <h4 className="fs-18 mb-2">{tier.supply}</h4>
                        <div className="bg-white rounded-1 p-2 mb-3">
                          <img
                            src={tier.image}
                            loading="lazy"
                            decoding="async"
                            className="w-100"
                            style={{ height: '165px', objectFit: 'contain' }}
                            alt={tier.imageAlt}
                          />
                        </div>
                        <div className="fs-32 fw-bold text-dark mb-1">{tier.perBottle}</div>
                        <div className="fs-14 text-muted mb-2">Total: {tier.totalPrice}</div>
                        <p className="fs-13 mb-4 flex-grow-1">{tier.shipping}</p>
                        <a
                          href={review.officialUrl}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className={tier.recommended ? 'btn-main w-100' : 'btn-main btn-line w-100'}
                        >
                          <span>Check Availability</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-light p-4 rounded-1 border">
                  <div className="row g-3 align-items-center">
                    {review.guaranteeImage && (
                      <div className="col-md-4 text-center">
                        <img
                          src={review.guaranteeImage}
                          loading="lazy"
                          decoding="async"
                          className="img-fluid"
                          style={{ maxHeight: '70px', objectFit: 'contain' }}
                          alt={review.guaranteeImageAlt || `${review.productName} 60-day money-back guarantee`}
                        />
                      </div>
                    )}
                    <div className={review.guaranteeImage ? 'col-md-8' : 'col-12'}>
                      <h4 className="fs-18 mb-2">60-Day Money-Back Guarantee Fine Print</h4>
                      <p className="mb-0">{review.guaranteeDetails}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pros & Cons */}
              <div id="pros-cons" className="mb-5">
                <h2 className="mb-3">6. {review.productName} Pros &amp; Cons</h2>
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="bg-color-op-1 p-4 rounded-1 h-100">
                      <h3 className="fs-20 mb-3">What We Like</h3>
                      <ul className="ul-check mb-0">
                        {review.pros.map((pro) => (
                          <li key={pro}>{pro}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="bg-light p-4 rounded-1 h-100 border">
                      <h3 className="fs-20 mb-3">Limitations to Know</h3>
                      <ul className="mb-0 ps-3">
                        {review.cons.map((con) => (
                          <li key={con} className="mb-2">{con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Usage & Expected Timeline */}
              <div id="usage" className="mb-5">
                <h2 className="mb-3">7. How to Take {review.productName} (3 Steps) &amp; Timeline</h2>
                <div className="row g-3 mb-4">
                  {review.usageSteps.map((st) => (
                    <div key={st.step} className="col-md-4">
                      <div className="bg-light p-4 rounded-1 h-100 border">
                        <div className="fs-28 fw-bold id-color mb-2">{st.step}</div>
                        <h4 className="fs-18 mb-2">{st.title}</h4>
                        <p className="fs-14 mb-0">{st.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="row g-3">
                  {review.expectedTimeline.map((item) => (
                    <div key={item.window} className="col-md-4">
                      <div className="bg-color-op-1 p-4 rounded-1 h-100">
                        <div className="fw-bold id-color mb-1">{item.window}</div>
                        <p className="fs-14 mb-0">{item.expectation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comparison */}
              <div id="comparison" className="mb-5">
                <h2 className="mb-3">8. {review.productName} vs. Ordinary Oral Care</h2>
                <div className="table-responsive">
                  <table className="table table-bordered bg-white mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th>Criteria</th>
                        <th>{review.productName} Chewable</th>
                        <th>Gut Capsules / Antiseptic Mouthwash</th>
                      </tr>
                    </thead>
                    <tbody>
                      {review.comparisonRows.map((row) => (
                        <tr key={row.feature}>
                          <td className="fw-bold text-dark">{row.feature}</td>
                          <td>{row.product}</td>
                          <td>{row.alternative}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Final Clinician Evaluation Rubric */}
              <div id="verdict" className="mb-5 bg-color-op-1 p-40 rounded-1">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                  <h2 className="mb-0">9. Clinician Evaluation Rubric</h2>
                  <span className="bg-color text-white px-3 py-2 rounded-1 fw-bold">
                    Overall: {review.overallScore.toFixed(1)} / 5.0
                  </span>
                </div>
                <div className="row g-3 mb-4">
                  {review.subScores.map((sub) => (
                    <div key={sub.label} className="col-md-6">
                      <div className="bg-white p-3 rounded-1 h-100">
                        <div className="d-flex justify-content-between fw-bold text-dark mb-1">
                          <span>{sub.label}</span>
                          <span className="id-color">{sub.score.toFixed(1)} / 5</span>
                        </div>
                        <p className="fs-13 text-muted mb-0">{sub.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mb-3">{review.summary}</p>
                <div className="d-flex flex-wrap gap-2">
                  <a
                    href={review.officialUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="btn-main"
                  >
                    <span>Official {review.productName} Website</span>
                  </a>
                  <Link href="/booking" className="btn-main btn-line">
                    <span>Schedule Smile Evaluation</span>
                  </Link>
                </div>
              </div>

              {/* FAQ */}
              <div id="faq" className="mb-5">
                <h2 className="mb-3">10. Frequently Asked Questions</h2>
                <ReviewFaqAccordion faqs={review.faqs} />
              </div>

              {/* Sources */}
              <div className="bg-light p-4 rounded-1 border">
                <h4 className="fs-18 mb-2">Clinical References &amp; Methodology</h4>
                <ul className="fs-14 mb-0 ps-3">
                  {review.clinicalSources.map((src) => (
                    <li key={src} className="mb-1">{src}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <div className="col-lg-4">
              <div style={{ position: 'sticky', top: '110px' }}>
                <div className="p-4 bg-light rounded-1 mb-4 border">
                  <h4 className="mb-3">In This Review</h4>
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} className="text-dark">
                          <i className="fa fa-angle-right id-color me-2"></i>
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-color-op-1 rounded-1 mb-4">
                  <h4 className="mb-2">Considering Smile Design or Veneers?</h4>
                  <p className="fs-14 mb-3">
                    Supplements support daily freshness, while ultra-thin porcelain veneers and clinical cleanings transform smile aesthetics and structural health.
                  </p>
                  <Link href="/booking" className="btn-main w-100 text-center">
                    <span>Book Consultation</span>
                  </Link>
                </div>

                <div className="p-4 bg-light rounded-1 border">
                  <h4 className="mb-3">Related Dental Guides</h4>
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                    {blogPosts.slice(0, 3).map((post) => (
                      <li key={post.slug}>
                        <Link href={`/blog/${post.slug}`} className="fw-600 text-dark d-block">
                          {post.title}
                        </Link>
                        <small className="text-muted">{post.category} · {post.readTime}</small>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
