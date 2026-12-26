import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import MobileStickyOrderBar from '@/components/MobileStickyOrderBar';
import ReviewFaqAccordion from '@/components/ReviewFaqAccordion';
import { getBlogPostsForReview } from '@/lib/blogPosts';
import type { DentalReview } from '@/lib/reviews';
import { buildBreadcrumbSchema, buildPublisherSchema } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';

export default function ReviewArticleView({ review }: { review: DentalReview }) {
  const tocItems = [
    { id: 'overview', label: 'Quick Verdict & Overview' },
    { id: 'why-readers-search', label: `Why Read ${review.productName} Reviews` },
    { id: 'triage', label: 'When It Helps vs. Dental Exam' },
    { id: 'how-it-works', label: `How ${review.productName} Works` },
    { id: 'ingredients', label: 'Supplement Facts & Ingredients' },
    { id: 'veneer-safety', label: 'Veneers, Crowns & Bonding Safety' },
    { id: 'pricing', label: `${review.productName} Price & Packages` },
    ...(review.bonuses && review.bonuses.length > 0
      ? [{ id: 'bonuses', label: `${review.bonuses.length} Free Digital Bonuses` }]
      : []),
    { id: 'pros-cons', label: 'Pros, Cons & Alternatives' },
    { id: 'usage', label: 'Usage, Routine & 30-Day Check' },
    { id: 'safety', label: 'Side Effects & Safety Guide' },
    { id: 'verdict', label: 'Dentist Score & Final Verdict' },
    { id: 'faq', label: `${review.productName} FAQ` },
  ];

  const publisherSchema = buildPublisherSchema();

  // Schema sab kuch review JSON se banta hai — naya review add karne par
  // yahan coding nahi karni padegi. Prices pricingTiers se, dates data se.
  const tierPrices = review.pricingTiers
    .map((tier) => Number(String(tier.totalPrice).replace(/[^0-9.]/g, '')))
    .filter((price) => Number.isFinite(price) && price > 0);
  const publishedIso = review.publishedDateIso || review.updatedDateIso;
  const modifiedIso = review.updatedDateIso || review.publishedDateIso;
  const relatedGuides = getBlogPostsForReview(review.slug, review.category, 5);

  const reviewJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: review.productName,
    description: review.metaDescription,
    category: review.category,
    image: [`${siteConfig.domain}${review.image}`],
    brand: { '@type': 'Brand', name: review.brand || review.productName },
    offers: {
      '@type': 'AggregateOffer',
      ...(tierPrices.length
        ? {
            lowPrice: String(Math.min(...tierPrices)),
            highPrice: String(Math.max(...tierPrices)),
            offerCount: String(tierPrices.length),
          }
        : {}),
      priceCurrency: 'USD',
    },
    review: {
      '@type': 'Review',
      name: review.headline,
      reviewBody: review.summary,
      ...(publishedIso ? { datePublished: publishedIso } : {}),
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.overallScore.toFixed(1),
        bestRating: '5',
        worstRating: '1',
      },
      author: {
        '@type': 'Person',
        '@id': `${siteConfig.domain}/#doctor`,
        name: 'Dr. Jeinner Guerra',
        url: `${siteConfig.domain}/about/`,
      },
      publisher: publisherSchema,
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

  const articleSchemaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: review.headline,
    description: review.metaDescription,
    keywords: review.keywords.join(', '),
    inLanguage: 'en-US',
    mainEntityOfPage: `${siteConfig.domain}/reviews/${review.slug}/`,
    ...(publishedIso ? { datePublished: publishedIso } : {}),
    ...(modifiedIso ? { dateModified: modifiedIso } : {}),
    author: {
      '@type': 'Person',
      '@id': `${siteConfig.domain}/#doctor`,
      name: 'Dr. Jeinner Guerra',
      url: `${siteConfig.domain}/about/`,
    },
    publisher: publisherSchema,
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
      <JsonLd data={articleSchemaJsonLd} />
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
              <h1>{review.headline}</h1>
              <ul className="crumb">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/reviews">Dental Reviews</Link></li>
                <li className="active">{review.productName}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="review-article">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-8">
              {/* Compact Author & Rating Bar */}
              <div className="d-flex justify-content-between align-items-center gap-2 pb-3 mb-3 mb-lg-4 border-bottom">
                <div className="d-flex align-items-center min-w-0">
                  <img
                    src="/images/doctor/dr-jeinner-guerra-avatar-v2.webp"
                    width={44}
                    height={44}
                    className="circle me-2 me-sm-3 flex-shrink-0"
                    style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                    alt="Headshot portrait of cosmetic dentist Dr. Jeinner Guerra"
                  />
                  <div className="min-w-0">
                    <div className="fw-bold text-dark fs-15 lh-sm">
                      Reviewed by{' '}
                      <Link href="/about" className="id-color">Dr. Jeinner Guerra</Link>
                    </div>
                    <div className="fs-12 text-muted mt-1 text-nowrap">
                      Clinical Guide · {review.readTime}
                    </div>
                  </div>
                </div>
                <div className="bg-color text-white px-2 px-sm-3 py-2 rounded-1 fw-bold fs-14 flex-shrink-0 text-nowrap">
                  ★ {review.overallScore.toFixed(1)} / 5.0
                </div>
              </div>

              {/* Mobile Quick-Jump Table of Contents */}
              <details className="mobile-toc-details bg-light rounded-1 border p-3 mb-4 d-lg-none">
                <summary className="fw-bold text-dark fs-15 d-flex justify-content-between align-items-center">
                  <span>In This {review.productName} Guide ({tocItems.length} Sections)</span>
                  <i className="fa fa-angle-down id-color ms-2"></i>
                </summary>
                <ul className="list-unstyled mb-0 mt-3 pt-2 border-top d-flex flex-column gap-2 fs-14">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="text-dark d-block py-1">
                        <i className="fa fa-angle-right id-color me-2"></i>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Short Verdict & Product Hero */}
              {(() => {
                const lowestTier = review.pricingTiers[review.pricingTiers.length - 1];
                const bestPerBottle = lowestTier ? lowestTier.perBottle : 'From $49 / bottle';
                return (
                  <div className="bg-white rounded-2 border shadow-sm overflow-hidden mb-4 mb-md-5">
                    <div className="bg-color-op-1 px-3 px-md-4 py-3 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        <span className="badge bg-color text-white px-2 py-1 text-uppercase" style={{ letterSpacing: '0.04em' }}>
                          Dentist Short Verdict
                        </span>
                        <span className="fs-13 fw-600 text-muted">{review.category}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fs-13 fw-bold text-dark">Clinical Rating:</span>
                        <span className="badge bg-color text-white px-3 py-2 fs-13 rounded-pill">
                          ★ {review.overallScore.toFixed(1)} / 5.0
                        </span>
                      </div>
                    </div>

                    <div className="p-3 p-md-4">
                      <div className="row g-4 align-items-stretch">
                        <div className="col-lg-5">
                          <div className="bg-light rounded-2 border p-3 d-flex flex-column justify-content-between h-100">
                            <div className="bg-white rounded-2 p-3 border text-center d-flex align-items-center justify-content-center flex-grow-1 mb-3">
                              <img
                                src={review.image}
                                width={640}
                                height={480}
                                decoding="async"
                                className="w-100"
                                style={{ maxHeight: '230px', width: 'auto', maxWidth: '100%', objectFit: 'contain' }}
                                alt={review.imageAlt}
                              />
                            </div>
                            <div className="row g-2 text-center">
                              <div className="col-6">
                                <div
                                  className="bg-white border h-100 d-flex flex-column justify-content-center px-2 py-2"
                                  style={{ borderRadius: '8px' }}
                                >
                                  <div
                                    className="text-uppercase fw-bold text-muted mb-1"
                                    style={{ fontSize: '11px', letterSpacing: '0.05em', lineHeight: 1.2 }}
                                  >
                                    Best Price
                                  </div>
                                  <div
                                    className="fw-bold id-color"
                                    style={{ fontSize: '15px', lineHeight: 1.25 }}
                                  >
                                    {bestPerBottle}
                                  </div>
                                </div>
                              </div>
                              <div className="col-6">
                                <div
                                  className="bg-white border h-100 d-flex flex-column justify-content-center px-2 py-2"
                                  style={{ borderRadius: '8px' }}
                                >
                                  <div
                                    className="text-uppercase fw-bold text-muted mb-1"
                                    style={{ fontSize: '11px', letterSpacing: '0.05em', lineHeight: 1.2 }}
                                  >
                                    Money-Back
                                  </div>
                                  <div
                                    className="fw-bold text-dark"
                                    style={{ fontSize: '15px', lineHeight: 1.25 }}
                                  >
                                    60-Day Policy
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="col-lg-7 d-flex flex-column">
                          <h2
                            className="fw-bold mb-2"
                            style={{ fontSize: 'clamp(1.22rem, 1.75vw, 1.48rem)', lineHeight: 1.32, color: '#0f2942' }}
                          >
                            {review.verdictTitle}
                          </h2>
                          <p className="mb-3" style={{ fontSize: '15px', lineHeight: 1.65, color: '#2c3749' }}>
                            {review.summary}
                          </p>

                          <div className="bg-color-op-1 rounded-2 p-3 mb-3">
                            <div className="fs-12 text-uppercase fw-bold id-color mb-2" style={{ letterSpacing: '0.04em' }}>
                              Clinical Takeaways at a Glance
                            </div>
                            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 fs-14 text-dark">
                              {review.pros.slice(0, 3).map((item) => (
                                <li key={item} className="d-flex align-items-start gap-2">
                                  <i className="fa fa-check-circle text-success mt-1 flex-shrink-0"></i>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-auto">
                            <div className="d-flex flex-wrap gap-2">
                              <a
                                href={review.officialUrl}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                className="btn-main flex-grow-1 flex-sm-grow-0 text-center"
                              >
                                <span>Visit Official {review.productName} Site</span>
                              </a>
                              <a
                                href="#pricing"
                                className="btn-main btn-line flex-grow-1 flex-sm-grow-0 text-center"
                              >
                                <span>Compare Bundles</span>
                              </a>
                            </div>
                            <div className="fs-12 text-muted mt-2">
                              <i className="fa fa-shield id-color me-1"></i>
                              One-time checkout · Official 60-day guarantee · Direct USA shipping
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {review.certificationsImage && (
                      <div className="bg-light border-top px-3 py-2 text-center">
                        <img
                          src={review.certificationsImage}
                          width={760}
                          height={128}
                          decoding="async"
                          className="img-fluid"
                          style={{ maxHeight: '52px', width: 'auto', objectFit: 'contain' }}
                          alt={review.certificationsImageAlt || `${review.productName} manufacturing certifications`}
                        />
                      </div>
                    )}
                  </div>
                );
              })()}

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

              {/* Editorial Deep Dive Part 1 */}
              {review.editorialIntroSections.slice(0, 2).map((sec) => (
                <div key={sec.id} id={sec.id} className="mb-5">
                  <h2 className="mb-3">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="mb-3" style={{ lineHeight: 1.7 }}>{p}</p>
                  ))}
                  {sec.highlightStat && (
                    <div className="bg-color-op-1 p-4 rounded-1 mb-3 border-start border-4 border-primary">
                      <span className="badge bg-color text-white px-2 py-1 mb-2">{sec.highlightStat.badge}</span>
                      <div className="fs-22 fw-bold text-dark mb-1">{sec.highlightStat.stat}</div>
                      <p className="mb-0 fs-14">{sec.highlightStat.detail}</p>
                    </div>
                  )}
                  {sec.cards && sec.cards.length > 0 && (
                    <div className="row g-3 mb-3">
                      {sec.cards.map((card) => (
                        <div key={card.title} className={sec.cards && sec.cards.length % 3 === 0 ? 'col-md-4' : 'col-md-6'}>
                          <div className="bg-light p-3 p-md-4 rounded-1 h-100 border">
                            {card.tag && <div className="fs-12 fw-bold id-color mb-1">{card.tag}</div>}
                            <h3 className="fs-17 mb-2">{card.title}</h3>
                            <p className="fs-14 mb-0">{card.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {sec.bullets && (
                    <ul className="ul-check mb-3">
                      {sec.bullets.map((b) => (
                        <li key={b} className="mb-2">{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.callout && (
                    <div className="bg-light p-4 rounded-1 border-start border-4 border-primary">
                      <div className="fw-bold text-dark mb-1">{sec.callout.title}</div>
                      <p className="mb-0 fs-15">{sec.callout.text}</p>
                    </div>
                  )}
                </div>
              ))}

              {/* Clinical Triage */}
              <div id="triage" className="mb-5">
                <h2 className="mb-3">When {review.productName} Fits vs. When to Book a Dental Exam</h2>
                <div className="row g-3">
                  {review.triageItems.map((item) => (
                    <div key={item.scenario} className="col-md-4">
                      <div className="bg-light p-4 rounded-1 h-100 d-flex flex-column border">
                        <h3 className="fs-18 mb-2">{item.scenario}</h3>
                        <p className="fs-14 mb-3 flex-grow-1">{item.guidance}</p>
                        <Link href={item.actionHref} className="btn-plus mt-auto" aria-label={item.actionLabel}>
                          <i className="fa fa-plus"></i>
                          <span>{item.actionLabel}</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editorial Deep Dive Part 2 */}
              {review.editorialIntroSections.slice(2).map((sec) => (
                <div key={sec.id} id={sec.id} className="mb-5">
                  <h2 className="mb-3">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="mb-3" style={{ lineHeight: 1.7 }}>{p}</p>
                  ))}
                  {sec.cards && sec.cards.length > 0 && (
                    <div className="row g-3 mb-3">
                      {sec.cards.map((card) => (
                        <div key={card.title} className="col-md-4">
                          <div className="bg-light p-3 p-md-4 rounded-1 h-100 border">
                            {card.tag && <div className="fs-12 fw-bold id-color mb-1">{card.tag}</div>}
                            <h3 className="fs-17 mb-2">{card.title}</h3>
                            <p className="fs-14 mb-0">{card.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {sec.callout && (
                    <div className="bg-color-op-1 p-4 rounded-1 border-start border-4 border-primary">
                      <div className="fw-bold text-dark mb-1">{sec.callout.title}</div>
                      <p className="mb-0 fs-15">{sec.callout.text}</p>
                    </div>
                  )}
                </div>
              ))}

              {/* Ingredients & Supplement Facts */}
              <div id="ingredients" className="mb-5">
                <h2 className="mb-3">{review.productName} Ingredients, Supplement Facts, and Oral Science</h2>
                {review.strainVisuals && review.strainVisuals.length > 0 && (
                  <div className="row g-4 mb-4">
                    {review.strainVisuals.map((strain) => (
                      <div key={strain.name} className="col-md-4">
                        <div className="bg-light p-4 rounded-1 h-100 d-flex flex-column border text-center">
                          <div className="mx-auto mb-3" style={{ maxWidth: '150px' }}>
                            <img
                              src={strain.image}
                              width={300}
                              height={300}
                              decoding="async"
                              className="w-100 rounded-circle"
                              style={{ height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain' }}
                              alt={strain.imageAlt}
                            />
                          </div>
                          <div className="bg-color text-white fw-bold px-3 py-2 rounded-1 mb-3 fs-16">
                            {strain.name}
                          </div>
                          <ul className="ul-check text-start fs-14 mb-3">
                            {strain.highlights.map((hl) => (
                              <li key={hl} className="mb-1 fw-600">{hl}</li>
                            ))}
                          </ul>
                          <p className="fs-13 text-muted text-start mb-0 mt-auto">
                            {strain.clinicalNote}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="table-responsive mb-4">
                  <table className="table table-bordered bg-white mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th>Ingredient</th>
                        <th>Per 1 Soft Tablet</th>
                        <th>Oral Microbiology Role</th>
                        <th>Dentist Note</th>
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
                          width={460}
                          height={358}
                          decoding="async"
                          className="w-100 rounded-1 bg-white p-2"
                          style={{ maxHeight: '190px', height: 'auto', objectFit: 'contain' }}
                          alt={review.blendImageAlt || `${review.productName} botanical and mineral blend`}
                        />
                      </div>
                    )}
                    <div className={review.blendImage ? 'col-md-8' : 'col-12'}>
                      <h3 className="fs-18 mb-2">What the {review.productName} Label &amp; Dental Studies Show</h3>
                      <ul className="mb-0 ps-3">
                        {review.labelNotes.map((note) => (
                          <li key={note} className="mb-2">{note}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cosmetic Dentist Veneer & Bonding Section */}
              <div id="veneer-safety" className="mb-5 bg-light p-40 rounded-1 border">
                <div className="subtitle id-color mb-2">Cosmetic Dentistry Guidance</div>
                <h2 className="mb-3">Can You Use {review.productName} With Porcelain Veneers, Crowns, or Bonding?</h2>
                <p className="mb-3">{review.veneerAndEnamelSafety.summary}</p>
                <ul className="ul-check mb-0">
                  {review.veneerAndEnamelSafety.points.map((pt) => (
                    <li key={pt} className="mb-2">{pt}</li>
                  ))}
                </ul>
              </div>

              {/* Pricing, Packages & Value */}
              <div id="pricing" className="mb-5">
                <h2 className="mb-3">{review.productName} Price, Packages, and 60-Day Money-Back Guarantee</h2>
                <div className="row g-3 mb-4">
                  {review.pricingTiers.map((tier) => (
                    <div key={tier.tier} className="col-md-4">
                      <div
                        className={`p-4 rounded-1 h-100 d-flex flex-column text-center border ${
                          tier.recommended ? 'bg-color-op-1 border-primary' : 'bg-light'
                        }`}
                      >
                        <div className="subtitle id-color mb-1">{tier.tier}</div>
                        <h3 className="fs-18 mb-2">{tier.supply}</h3>
                        <div className="bg-white rounded-1 p-2 mb-3">
                          <img
                            src={tier.image}
                            width={380}
                            height={328}
                            decoding="async"
                            className="w-100"
                            style={{ height: '165px', width: '100%', objectFit: 'contain' }}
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
                          <span>Order {review.productName}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-light p-4 rounded-1 border mb-4">
                  <div className="row g-3 align-items-center">
                    {review.guaranteeImage && (
                      <div className="col-md-4 text-center">
                        <img
                          src={review.guaranteeImage}
                          width={480}
                          height={65}
                          decoding="async"
                          className="img-fluid"
                          style={{ maxHeight: '70px', width: 'auto', objectFit: 'contain' }}
                          alt={review.guaranteeImageAlt || `${review.productName} 60-day money-back guarantee`}
                        />
                      </div>
                    )}
                    <div className={review.guaranteeImage ? 'col-md-8' : 'col-12'}>
                      <h3 className="fs-18 mb-2">60-Day Money-Back Guarantee &amp; Official Buying Tips</h3>
                      <p className="mb-0">{review.guaranteeDetails}</p>
                    </div>
                  </div>
                </div>

                {review.bonuses && review.bonuses.length > 0 && (() => {
                  const totalBonusValue = review.bonuses.reduce((sum, b) => {
                    const m = b.retailValue.match(/\$(\d+(?:\.\d+)?)/);
                    return sum + (m ? parseFloat(m[1]) : 0);
                  }, 0);
                  const valueBadge = totalBonusValue > 0 ? ` ($${Math.round(totalBonusValue)} Combined Value)` : '';
                  const bonusColClass = review.bonuses.length === 2 ? 'col-md-6' : 'col-md-4';
                  return (
                  <div id="bonuses" className="mb-4">
                    <div className="subtitle id-color mb-1">Included With Multi-Bottle Bundles</div>
                    <h3 className="fs-24 mb-3">
                      {review.bonuses.length} Free {review.productName} Digital Bonus {review.bonuses.length === 1 ? 'Guide' : 'Guides'}{valueBadge}
                    </h3>
                    <p className="mb-3">
                      When patients compare {review.productName} bundles, the digital guides included on 3-bottle and 6-bottle packages add practical day-one home care guidance alongside the daily tablets. Here is what each bonus covers and how to use it safely around dental work:
                    </p>
                    <div className="row g-4">
                      {review.bonuses.map((bonus) => (
                        <div key={bonus.badge} className={bonusColClass}>
                          <div className="bg-light rounded-1 overflow-hidden h-100 d-flex flex-column border">
                            <div className="bg-white p-2 border-bottom">
                              <img
                                src={bonus.image}
                                width={460}
                                height={333}
                                decoding="async"
                                className="w-100 rounded-1"
                                style={{ height: '185px', objectFit: 'cover' }}
                                alt={bonus.imageAlt}
                              />
                            </div>
                            <div className="p-4 d-flex flex-column flex-grow-1">
                              <div className="d-flex justify-content-between align-items-center gap-2 mb-2 flex-wrap">
                                <span className="badge bg-color text-white px-2 py-1">{bonus.badge}</span>
                                <span className="fs-13 fw-bold id-color">{bonus.retailValue}</span>
                              </div>
                              <h4 className="fs-18 mb-2">{bonus.title}</h4>
                              <div className="fs-12 fw-600 text-muted mb-2">{bonus.includedWith}</div>
                              <p className="fs-14 mb-3 flex-grow-1">{bonus.description}</p>
                              <div className="bg-color-op-1 p-3 rounded-1 fs-13 mt-auto">
                                <strong>Dentist Tip:</strong> {bonus.dentistTip}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  );
                })()}

                <h3 className="fs-22 mb-3">Is {review.productName} Worth the Money? Daily Cost Snapshot</h3>
                <div className="row g-3 mb-3 text-center">
                  {review.pricingTiers.map((tier) => {
                    const priceNum = parseFloat(tier.totalPrice.replace(/[^0-9.]/g, '')) || 0;
                    const shipMatch = tier.shipping.match(/\+\s*\$(\d+(?:\.\d+)?)/);
                    const shipNum = shipMatch ? parseFloat(shipMatch[1]) : 0;
                    const dayMatch = tier.supply.match(/(\d+)\s*-?\s*Day/i);
                    const bottleMatch = tier.supply.match(/(\d+)\s*Bottle/i);
                    const days = dayMatch ? parseInt(dayMatch[1], 10) : bottleMatch ? parseInt(bottleMatch[1], 10) * 30 : 30;
                    const dailyCost = ((priceNum + shipNum) / days).toFixed(2);
                    const shortLabel = bottleMatch ? `${bottleMatch[1]}-Bottle ${tier.tier}` : tier.tier;
                    return (
                      <div key={tier.supply} className="col-md-4">
                        <div className={tier.recommended ? 'bg-color-op-1 p-3 rounded-1 border border-primary h-100' : 'bg-light p-3 rounded-1 border h-100'}>
                          <div className={tier.recommended ? 'fs-12 fw-bold id-color' : 'fs-12 fw-bold text-muted'}>{shortLabel}</div>
                          <div className="fs-24 fw-bold text-dark my-1">${dailyCost} / day</div>
                          <div className="fs-13 text-muted">{tier.shipping}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {review.valueAnalysisParagraphs.map((p, idx) => (
                  <p key={idx} className="mb-3" style={{ lineHeight: 1.7 }}>{p}</p>
                ))}

                <div className="bg-color-op-1 p-4 rounded-1">
                  <h4 className="fs-18 mb-2">Before You Buy {review.productName}: Quick 6-Point Checklist</h4>
                  <ul className="ul-check mb-0">
                    {review.preBuyChecklist.map((chk) => (
                      <li key={chk} className="mb-1">{chk}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pros, Cons & Comparison */}
              <div id="pros-cons" className="mb-5">
                <h2 className="mb-3">{review.productName} Pros, Cons, and Comparison With Daily Alternatives</h2>
                <div className="row g-4 mb-4">
                  <div className="col-md-6">
                    <div className="bg-color-op-1 p-4 rounded-1 h-100">
                      <h3 className="fs-20 mb-3">Strengths Observed</h3>
                      <ul className="ul-check mb-0">
                        {review.pros.map((pro) => (
                          <li key={pro} className="mb-2">{pro}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="bg-light p-4 rounded-1 h-100 border">
                      <h3 className="fs-20 mb-3">Key Considerations</h3>
                      <ul className="mb-0 ps-3">
                        {review.cons.map((con) => (
                          <li key={con} className="mb-2">{con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="table table-bordered bg-white mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th>Oral Care Option</th>
                        <th>Main Role</th>
                        <th>Important Context</th>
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

              {/* Usage, Daily Routine & 30-Day Check */}
              <div id="usage" className="mb-5">
                <h2 className="mb-3">How to Take {review.productName} &amp; Build a Supportive Routine</h2>
                <div className="row g-3 mb-4">
                  {review.usageSteps.map((st) => (
                    <div key={st.step} className={review.usageSteps.length === 4 ? 'col-md-6 col-lg-3' : 'col-md-4'}>
                      <div className="bg-light p-4 rounded-1 h-100 border">
                        <div className="fs-28 fw-bold id-color mb-2">{st.step}</div>
                        <h3 className="fs-18 mb-2">{st.title}</h3>
                        <p className="fs-14 mb-0">{st.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {review.dailyRoutineSections.map((sec) => (
                  <div key={sec.id} className="mb-4">
                    <h3 className="fs-22 mb-2">{sec.heading}</h3>
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx} className="mb-3" style={{ lineHeight: 1.7 }}>{p}</p>
                    ))}
                    {sec.cards && sec.cards.length > 0 && (
                      <div className="row g-3 mb-2">
                        {sec.cards.map((card) => (
                          <div key={card.title} className="col-md-4">
                            <div className="bg-color-op-1 p-3 p-md-4 rounded-1 h-100">
                              {card.tag && <div className="fs-12 fw-bold id-color mb-1">{card.tag}</div>}
                              <h4 className="fs-17 mb-2">{card.title}</h4>
                              <p className="fs-14 mb-0">{card.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {sec.bullets && (
                      <ul className="ul-check mb-0">
                        {sec.bullets.map((b) => (
                          <li key={b} className="mb-2">{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <div className="bg-light p-4 rounded-1 border">
                  <h4 className="fs-18 mb-2">A Practical 30-Day {review.productName} Self-Check</h4>
                  <ol className="mb-0 ps-3">
                    {review.thirtyDayTracker.map((step) => (
                      <li key={step} className="mb-2">{step}</li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Side Effects & Safety */}
              <div id="safety" className="mb-5">
                <h2 className="mb-3">{review.productName} Side Effects and Safety Guidance</h2>
                <p className="mb-3">{review.safetyConsiderations.summary}</p>
                <div className="bg-color-op-1 p-4 rounded-1 mb-3">
                  <h3 className="fs-18 mb-2">Check With Your Physician or Dentist Before Starting If You:</h3>
                  <ul className="mb-0 ps-3">
                    {review.safetyConsiderations.consultGroups.map((grp) => (
                      <li key={grp} className="mb-2">{grp}</li>
                    ))}
                  </ul>
                </div>
                <p className="fs-14 text-muted mb-0">{review.safetyConsiderations.extraNote}</p>
              </div>

              {/* Final Dentist Score & Verdict */}
              <div id="verdict" className="mb-5 bg-color-op-1 p-3 p-md-4 rounded-2 border">
                <div className="bg-white p-3 p-md-4 rounded-2 border mb-4">
                  <div className="row g-3 align-items-center">
                    <div className="col-sm-8">
                      <div className="subtitle id-color mb-1">Clinical Evaluation Scorecard</div>
                      <h2 className="fs-26 mb-1">Final {review.productName} Review Verdict</h2>
                      <div className="fs-14 text-muted">
                        Daily Oral Microbiome &amp; Veneer-Safe Probiotic Rating
                      </div>
                    </div>
                    <div className="col-sm-4 text-sm-end">
                      <div className="d-inline-block bg-color text-white px-4 py-3 rounded-2 text-center">
                        <div className="fs-32 fw-bold lh-1">
                          {review.overallScore.toFixed(1)}
                          <span className="fs-16 fw-normal opacity-75"> / 5.0</span>
                        </div>
                        <div className="fs-12 mt-1 text-warning">★★★★★</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  {review.subScores.map((sub) => (
                    <div key={sub.label} className="col-md-6">
                      <div className="bg-white p-3 rounded-2 border h-100">
                        <div className="d-flex justify-content-between align-items-center fw-bold text-dark mb-2">
                          <span>{sub.label}</span>
                          <span className="id-color">{sub.score.toFixed(1)} / 5</span>
                        </div>
                        <div
                          className="w-100 rounded-pill overflow-hidden mb-2"
                          style={{ height: '6px', background: '#e5ebf5' }}
                        >
                          <div
                            className="h-100 rounded-pill"
                            style={{
                              width: `${Math.min(100, Math.round((sub.score / 5) * 100))}%`,
                              background: '#4a7cd2',
                            }}
                          />
                        </div>
                        <p className="fs-13 text-muted mb-0">{sub.note}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {review.finalVerdictParagraphs.map((p, idx) => (
                  <p key={idx} className="mb-3" style={{ lineHeight: 1.7 }}>{p}</p>
                ))}
                <div className="d-flex flex-wrap gap-2">
                  <a
                    href={review.officialUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="btn-main"
                  >
                    <span>Get {review.productName} From Official Website</span>
                  </a>
                </div>
              </div>

              {/* FAQ */}
              <div id="faq" className="mb-5">
                <h2 className="mb-3">{review.productName} FAQ</h2>
                <ReviewFaqAccordion faqs={review.faqs} />
              </div>

              {/* Sources & General Dental Education Note */}
              <div className="bg-light p-4 rounded-1 border">
                <h3 className="fs-18 mb-2">Clinical Sources &amp; Medical References</h3>
                <ul className="fs-14 mb-0 ps-3">
                  {review.clinicalSources.map((src) => (
                    <li key={src.url} className="mb-1">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="id-color"
                      >
                        {src.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <div className="col-lg-4">
              <div style={{ position: 'sticky', top: '110px' }}>
                <div className="p-4 bg-color-op-1 rounded-1 mb-4 border border-primary d-none d-lg-block">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-bold text-dark fs-18">{review.productName}</span>
                    <span className="badge bg-color text-white px-2 py-1">
                      ★ {review.overallScore.toFixed(1)} / 5
                    </span>
                  </div>
                  <p className="fs-14 mb-3">
                    From <strong>$49 / bottle</strong> · Free US shipping on bundles · 60-day guarantee
                  </p>
                  <a
                    href={review.officialUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="btn-main w-100 text-center"
                  >
                    <span>Buy {review.productName} Now</span>
                  </a>
                </div>

                <div className="p-4 bg-light rounded-1 mb-4 border d-none d-lg-block">
                  <h2 className="fs-20 mb-3">In This {review.productName} Review</h2>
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

                <div className="p-4 bg-light rounded-1 border">
                  <h2 className="fs-20 mb-3">Related {review.productName} &amp; Dental Guides</h2>
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                    {relatedGuides.map((post) => (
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

      <MobileStickyOrderBar
        productName={review.productName}
        officialUrl={review.officialUrl}
        overallScore={review.overallScore}
      />
    </>
  );
}
