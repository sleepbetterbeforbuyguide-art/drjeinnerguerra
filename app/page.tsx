import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { blogPosts } from '@/lib/blogPosts';
import { dentalServiceCategories } from '@/lib/dentalServices';
import { dentalReviews } from '@/lib/reviews';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';

export const metadata = buildPageMetadata({
  title: 'Dr. Jeinner Guerra | Modern Dental Care & Smile Design',
  absoluteTitle: true,
  description: siteConfig.description,
  path: '/',
  keywords: [
    'general and cosmetic dentistry',
    'porcelain veneers and Invisalign',
    'gum and periodontal care',
    'pediatric and emergency dentist',
    'dental supplement and product reviews',
  ],
});

const homeHowToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'What to Expect at Your Visit With Dr. Jeinner Guerra',
  description:
    'A clear four-step patient journey from digital dental diagnostics and preventive planning through cosmetic or restorative care.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Comprehensive Exam & Digital X-Rays',
      text: 'Start with a thorough evaluation of teeth, gums, bite alignment, and low-dose digital imaging.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Clear Treatment & Smile Preview',
      text: 'Review transparent treatment options across general, cosmetic, restorative, or orthodontic care.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Gentle, Conservative Treatment',
      text: 'Receive comfortable clinical care—from cleanings and fillings to veneers, crowns, implants, or periodontal therapy.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Ongoing Hygiene, Nutrition & Product Guidance',
      text: 'Protect long-term enamel and gum health with routine cleanings, home care coaching, and honest product reviews.',
    },
  ],
};

const coreSpecialtyMedia: Record<string, { image: string; alt: string }> = {
  'general-dentistry': {
    image: '/images/misc/p1.webp',
    alt: 'Dentist conducting a gentle routine dental exam and preventive checkup',
  },
  'cosmetic-dentistry': {
    image: '/images/editorial/veneers-craft.jpg',
    alt: 'Custom porcelain veneers beside a tooth shade guide for cosmetic smile design',
  },
  'restorative-dentistry': {
    image: '/images/editorial/digital-smile-3d.jpg',
    alt: '3D digital restorative dental planning screen and intraoral scanner',
  },
  orthodontics: {
    image: '/images/misc/p2.webp',
    alt: 'Patient consultation for clear aligners, braces, and balanced bite alignment',
  },
};

export default function Home() {
  const coreCategories = dentalServiceCategories.slice(0, 4);
  const specialtyCategories = dentalServiceCategories.slice(4);

  return (
    <>
      <JsonLd data={homeHowToSchema} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }])} />

      {/* Hero Section */}
      <section id="section-intro" className="text-light no-top no-bottom relative overflow-hidden">
        <div className="relative">
          <div className="abs abs-centered w-100 z-2">
            <div className="container">
              <div className="row g-4 align-items-center justify-content-between">
                <div className="col-lg-7">
                  <div className="spacer-single sm-hide"></div>
                  <div className="subtitle">{siteConfig.heroSubtitle}</div>
                  <h1 className="mb-3">{siteConfig.heroHeadline}</h1>
                  <p className="mb-4 text-white op-9" style={{ fontSize: '17px', maxWidth: '580px' }}>
                    Complete general, cosmetic, restorative, orthodontic, periodontal, pediatric, and urgent dental care—paired with nutrition education and honest product reviews.
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    <Link className="btn-main fx-slide" href="/booking">
                      <span>Book Consultation</span>
                    </Link>
                    <Link className="btn-main btn-line fx-slide" href="/services">
                      <span>Explore All Services</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mh-800">
            <div className="swiper wow scaleIn">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="swiper-inner relative overflow-hidden">
                    <img
                      src="/images/slider/2.jpg"
                      width={1440}
                      height={960}
                      alt="Dentist examining a smiling patient during a preventive checkup"
                      fetchPriority="high"
                      decoding="sync"
                      className="hero-slide-img"
                    />
                    <div className="sw-overlay op-5"></div>
                    <div className="gradient-edge-left z-2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Clinic Contact Strip */}
      <section className="bg-dark text-light pt-50 pb-30">
        <div className="container relative">
          <div className="row g-4 grid-divider">
            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex align-items-start justify-content-start justify-content-md-center">
                <i className="fs-60 id-color icon_phone flex-shrink-0"></i>
                <div className="ms-3 min-w-0">
                  <h2 className="fs-18 mb-0">Appointments &amp; Urgent Care</h2>
                  <p className="mb-0">Call: {siteConfig.phone}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex align-items-start justify-content-start justify-content-md-center">
                <i className="fs-60 id-color icon_clock flex-shrink-0"></i>
                <div className="ms-3 min-w-0">
                  <h2 className="fs-18 mb-0">Practice Hours</h2>
                  <p className="mb-0">{siteConfig.hours}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex align-items-start justify-content-start justify-content-md-center">
                <i className="fs-60 id-color icon_mail flex-shrink-0"></i>
                <div className="ms-3 min-w-0">
                  <h2 className="fs-18 mb-0">Patient Desk</h2>
                  <p className="mb-0">{siteConfig.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Philosophy & Overview */}
      <section>
        <div className="container">
          <div className="row g-4 gx-5 align-items-center">
            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-6">
                  <div className="rounded-1 overflow-hidden wow zoomIn">
                    <img
                      src="/images/misc/p1.webp"
                      width={580}
                      height={783}
                      decoding="async"
                      className="w-100 wow scaleIn"
                      style={{ height: 'auto' }}
                      alt="Comprehensive oral exam and patient consultation"
                    />
                  </div>
                </div>
                <div className="col-6">
                  <div className="spacer-single sm-hide"></div>
                  <div className="rounded-1 overflow-hidden wow zoomIn" data-wow-delay=".2s">
                    <img
                      src="/images/misc/p2.webp"
                      width={580}
                      height={783}
                      decoding="async"
                      className="w-100 wow scaleIn"
                      style={{ height: 'auto' }}
                      alt="Gentle dental checkup for family and cosmetic care"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="me-lg-3">
                <div className="subtitle s2 mb-3 wow fadeInUp" data-wow-delay=".0s">Patient-First Dentistry</div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">{siteConfig.aboutHeadline}</h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">{siteConfig.aboutSummary}</p>
                <ul className="ul-check text-dark cols-2 fw-600 mb-4 wow fadeInUp" data-wow-delay=".6s">
                  <li>Exams, Cleanings &amp; X-Rays</li>
                  <li>Veneers, Bonding &amp; Whitening</li>
                  <li>Implants, Crowns &amp; Aligners</li>
                  <li>Gum, Pediatric &amp; Urgent Care</li>
                </ul>

                <div className="d-flex flex-wrap gap-2">
                  <Link className="btn-main fx-slide" href="/booking"><span>Schedule Your Visit</span></Link>
                  <Link className="btn-main btn-line" href="/about"><span>Meet Dr. Guerra</span></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 10-Category Dental Services Architecture */}
      <section className="bg-color-op-1">
        <div className="container">
          <div className="row g-4 justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <div className="subtitle wow fadeInUp mb-2">Comprehensive Dental Services</div>
              <h2 className="wow fadeInUp" data-wow-delay=".1s">Complete Care From Preventive Cleanings to Full Smiles</h2>
              <p className="mb-0 text-muted wow fadeInUp" data-wow-delay=".2s">
                Explore every treatment, specialty unit, nutrition resource, and clinician product review we offer under one coordinated practice.
              </p>
            </div>
          </div>

          {/* Core 4 Clinical Pillars with Relevant Photos */}
          <div className="row g-4 mb-4">
            {coreCategories.map((cat) => {
              const media = coreSpecialtyMedia[cat.slug];
              return (
                <div key={cat.slug} className="col-lg-3 col-md-6">
                  <div className="bg-white rounded-1 overflow-hidden border h-100 d-flex flex-column">
                    {media && (
                      <Link href={cat.href} className="d-block border-bottom overflow-hidden">
                        <span className="visually-hidden">{cat.title}</span>
                        <img
                          src={media.image}
                          width={640}
                          height={400}
                          loading="lazy"
                          decoding="async"
                          className="w-100"
                          style={{ height: '180px', objectFit: 'cover', objectPosition: 'center top' }}
                          alt={media.alt}
                        />
                      </Link>
                    )}
                    <div className="p-4 d-flex flex-column flex-grow-1">
                      <div className="fs-12 fw-bold id-color text-uppercase mb-1">{cat.subtitle}</div>
                      <h3 className="h4 mb-2">
                        <Link href={cat.href} className="text-dark">{cat.title}</Link>
                      </h3>
                      <p className="fs-14 text-muted mb-3">{cat.heroSummary}</p>
                      <ul className="list-unstyled mb-3 d-flex flex-column gap-1 fs-13 text-dark">
                        {cat.treatments.slice(0, 4).map((t) => (
                          <li key={t.name}>
                            <i className="fa fa-check text-success me-2"></i>
                            {t.name}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-2 border-top">
                        <Link className="btn-plus" href={cat.href}>
                          <i className="fa fa-plus"></i>
                          <span>Explore {cat.shortLabel}</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 6 Specialty, Pediatric, Urgent, Wellness, Nutrition & Reviews Pillars */}
          <div className="row g-4">
            {specialtyCategories.map((cat) => (
              <div key={cat.slug} className="col-lg-4 col-md-6">
                <div className="bg-white rounded-1 border p-4 h-100 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <div>
                      <div className="fs-12 fw-bold id-color text-uppercase mb-1">{cat.subtitle}</div>
                      <h3 className="h5 mb-0">
                        <Link href={cat.href} className="text-dark">{cat.title}</Link>
                      </h3>
                    </div>
                    <span
                      className="bg-color-op-1 id-color rounded-1 d-inline-flex align-items-center justify-content-center flex-shrink-0"
                      style={{ width: '40px', height: '40px' }}
                    >
                      <i className={cat.iconClass}></i>
                    </span>
                  </div>
                  <p className="fs-14 text-muted mb-3">{cat.heroSummary}</p>
                  <ul className="list-unstyled mb-3 d-flex flex-column gap-1 fs-13 text-dark">
                    {cat.treatments.slice(0, 4).map((t) => (
                      <li key={t.name}>
                        <i className="fa fa-check text-success me-2"></i>
                        {t.name}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
                    <Link className="btn-plus" href={cat.href}>
                      <i className="fa fa-plus"></i>
                      <span>View {cat.shortLabel}</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link className="btn-main fx-slide" href="/services">
              <span>Browse Full Services Directory (All 10 Categories)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Clinical Precision + Clinic Visual Showcase */}
      <section>
        <div className="container">
          <div className="row gy-4 gx-5 align-items-center">
            <div className="col-lg-6">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">Why Patients Choose Our Practice</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Modern Diagnostics, Clear Plans &amp; Evidence-Based Care</h2>
              <p className="wow fadeInUp" data-wow-delay=".4s">
                Whether you are booking a child&apos;s first dental checkup, deep periodontal cleaning, urgent tooth repair, or custom porcelain veneers, we combine conservative clinical care with clear, jargon-free guidance.
              </p>

              <div className="border-bottom mb-4"></div>

              <div className="row g-4">
                <div className="col-sm-6">
                  <div className="h-100">
                    <h3 className="h5">Digital Diagnostics First</h3>
                    <p className="mb-0">Low-dose digital X-rays and 3D scans spot hidden cavities, gum pockets, and bite wear early.</p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <h3 className="h5">All-Ages Family &amp; Specialty Care</h3>
                    <p className="mb-0">Coordinated preventive, pediatric, orthodontic, periodontal, and urgent surgical care in one place.</p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <h3 className="h5">Enamel-Preserving Aesthetics</h3>
                    <p className="mb-0">Ultra-thin porcelain veneers, whitening, and bonding designed to protect healthy tooth structure.</p>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <h3 className="h5">Honest Product Reviews</h3>
                    <p className="mb-0">Clinician evaluations of toothbrushes, water flossers, mouthwash, nutrition, and oral probiotics.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-4 align-items-center">
                <div className="col-6 text-end">
                  <div className="w-80 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img
                      src="/images/homepage/veneers-shade-guide.webp"
                      width={760}
                      height={428}
                      loading="lazy"
                      decoding="async"
                      className="w-100 wow scaleIn"
                      style={{ aspectRatio: '4 / 3', height: 'auto', objectFit: 'cover' }}
                      alt="Dr. Jeinner Guerra matching porcelain veneer shades for a patient"
                    />
                  </div>
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img
                      src="/images/homepage/digital-smile-scan.webp"
                      width={760}
                      height={428}
                      loading="lazy"
                      decoding="async"
                      className="w-100 wow scaleIn"
                      style={{ aspectRatio: '4 / 3', height: 'auto', objectFit: 'cover' }}
                      alt="Dr. Jeinner Guerra performing a 3D intraoral dental scan"
                    />
                  </div>
                </div>

                <div className="col-6">
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img
                      src="/images/homepage/smiling-patient.webp"
                      width={760}
                      height={428}
                      loading="lazy"
                      decoding="async"
                      className="w-100 wow scaleIn"
                      style={{ aspectRatio: '4 / 5', height: 'auto', objectFit: 'cover', objectPosition: 'center top' }}
                      alt="Dr. Jeinner Guerra in clinical dental coat"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Independent Oral Care Supplement & Product Reviews */}
      <section className="bg-color-op-1">
        <div className="container">
          <div className="row g-4 justify-content-center mb-4">
            <div className="col-lg-8 text-center">
              <div className="subtitle id-color mb-2">Dental Products &amp; Reviews</div>
              <h2>Clinician-Reviewed Oral Probiotics &amp; Daily Supplements</h2>
              <p className="mb-0 text-muted">
                Compare ingredients, daily costs, enamel and veneer compatibility, and 60-day guarantees before buying oral care supplements.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {dentalReviews.map((review) => (
              <div key={review.slug} className="col-lg-4 col-md-6">
                <div className="bg-white rounded-1 border overflow-hidden h-100 d-flex flex-column">
                  <Link href={`/reviews/${review.slug}`} className="bg-white p-3 d-block border-bottom text-center">
                    <span className="visually-hidden">{review.productName} Dentist Review</span>
                    <img
                      src={review.image}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="w-100"
                      style={{ height: '190px', objectFit: 'contain' }}
                      alt={review.imageAlt}
                    />
                  </Link>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fs-13 fw-600 id-color">{review.category}</span>
                      <span className="badge bg-color text-white px-2 py-1">{review.overallScore.toFixed(1)} / 5.0</span>
                    </div>
                    <h3 className="h5 mb-2">
                      <Link href={`/reviews/${review.slug}`} className="text-dark">{review.productName} Dentist Review</Link>
                    </h3>
                    <p className="fs-14 text-muted mb-3 flex-grow-1">{review.verdictTitle}</p>
                    <div className="mt-auto pt-2 border-top">
                      <Link className="btn-plus" href={`/reviews/${review.slug}`}>
                        <i className="fa fa-plus"></i>
                        <span>Read {review.productName} Review</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link className="btn-main btn-line" href="/reviews">
              <span>Explore Dental Reviews Hub</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4-Step Patient Care Journey */}
      <section>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="subtitle wow fadeInUp mb-2">Your Visit, Simplified</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">How Your Care Plan Works From Day One</h2>
              <p className="wow fadeInUp">Every preventive, cosmetic, restorative, or periodontal treatment follows a structured four-step clinical protocol.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="bg-light border h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">01</div>
                <h3 className="h5">Comprehensive Exam &amp; X-Rays</h3>
                <p className="mb-3 fs-14">Thorough tooth, gum, and bite diagnostics using low-dose digital imaging and 3D scans.</p>
                <Link className="btn-plus" href="/services/general-dentistry">
                  <i className="fa fa-plus"></i>
                  <span>General Dentistry</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="bg-light border h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">02</div>
                <h3 className="h5">Personalized Care Preview</h3>
                <p className="mb-3 fs-14">Clear treatment options across aligners, veneers, crowns, implants, or deep gum therapy.</p>
                <Link className="btn-plus" href="/services/cosmetic-dentistry">
                  <i className="fa fa-plus"></i>
                  <span>Cosmetic Options</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="bg-light border h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">03</div>
                <h3 className="h5">Comfortable Clinical Care</h3>
                <p className="mb-3 fs-14">Minimally invasive procedures prioritizing enamel preservation, comfort, and durable fit.</p>
                <Link className="btn-plus" href="/services/restorative-dentistry">
                  <i className="fa fa-plus"></i>
                  <span>Restorative Care</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="bg-light border h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">04</div>
                <h3 className="h5">Wellness, Nutrition &amp; Follow-Up</h3>
                <p className="mb-3 fs-14">Ongoing cleanings, sensitivity control, nutrition coaching, and honest daily product advice.</p>
                <Link className="btn-plus" href="/services/oral-health-wellness">
                  <i className="fa fa-plus"></i>
                  <span>Wellness Guides</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Education Guides */}
      <section className="bg-light">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="subtitle id-color wow fadeInUp mb-2">Patient Education Library</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Latest Dental Health, Veneer &amp; Probiotic Guides</h2>
              <p className="col-lg-10 mx-auto mb-0 wow fadeInUp">Practical clinical articles helping patients understand daily oral hygiene, restorations, and supplement safety.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
          <div className="row g-4">
            {blogPosts.slice(0, 3).map((post) => (
              <div key={post.slug} className="col-lg-4 col-md-6">
                <div className="bg-white border rounded-1 overflow-hidden h-100 d-flex flex-column">
                  <Link href={`/blog/${post.slug}`}>
                    <span className="visually-hidden">{post.title}</span>
                    <img
                      src={post.image}
                      width={760}
                      height={428}
                      loading="lazy"
                      decoding="async"
                      className="w-100"
                      style={{ height: '210px', objectFit: 'cover' }}
                      alt={post.imageAlt}
                    />
                  </Link>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="fs-14 id-color mb-2">{post.category} · {post.readTime}</div>
                    <h3 className="h4 mb-2">
                      <Link href={`/blog/${post.slug}`} className="text-dark">{post.title}</Link>
                    </h3>
                    <p className="mb-3 op-8">{post.excerpt}</p>
                    <div className="mt-auto">
                      <Link className="btn-plus" href={`/blog/${post.slug}`}>
                        <i className="fa fa-plus"></i>
                        <span>Read guide</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Conversion CTA */}
      <section className="bg-color text-light pt-40 pb-40">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-8">
              <h2 className="mb-0 fs-32">Ready to schedule your exam, cosmetic consultation, or dental checkup?</h2>
            </div>
            <div className="col-md-4 d-flex flex-wrap gap-2 justify-content-md-end">
              <Link className="btn-main btn-line fx-slide" href="/services"><span>All Services</span></Link>
              <Link className="btn-main btn-line fx-slide" href="/booking"><span>Book Consultation</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
