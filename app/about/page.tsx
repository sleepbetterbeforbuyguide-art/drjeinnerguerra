import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';

export const metadata = buildPageMetadata({
  title: 'About Dr. Jeinner Guerra — Cosmetic Dentist & Lab Director',
  description:
    'Meet Dr. Jeinner Guerra (@dr.jinner.guerra): clinical instructor at Biodentium Academy, Porcelainveneers LAB S.A.S. leader, and cosmetic & restorative dentist.',
  path: '/about',
  keywords: [
    'About Dr. Jeinner Guerra',
    'dr.jinner.guerra cosmetic dentist',
    'Porcelainveneers LAB S.A.S.',
    'Biodentium Academy instructor',
    'minimally invasive porcelain veneers',
  ],
});

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Dr. Jeinner Guerra',
  url: `${siteConfig.domain}/about/`,
  description:
    'Clinical background, laboratory craftsmanship, educational leadership, and patient-care principles of Dr. Jeinner Guerra.',
  mainEntity: {
    '@id': `${siteConfig.domain}/#doctor`,
  },
};

const clinicalPillars = [
  {
    number: '01',
    title: 'Biology & Enamel First',
    summary:
      'Every aesthetic plan starts with bite stability, periodontal health, and maximal conservation of natural tooth structure—never rushing into irreversible tooth reduction.',
  },
  {
    number: '02',
    title: 'Chairside Ceramist Collaboration',
    summary:
      'Working directly beside Porcelainveneers LAB S.A.S. technicians ensures lifelike incisal translucency, natural texture, and custom shade harmony calibrated under daylight.',
  },
  {
    number: '03',
    title: 'Transparent Home & Product Education',
    summary:
      'Long-term oral health happens between clinic visits. Dr. Guerra publishes plain-English guidance on dental nutrition, brushing habits, and ingredient-level oral supplement reviews.',
  },
];

export default function About() {
  return (
    <>
      <JsonLd data={aboutSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />

      {/* Subheader */}
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1>About Dr. Jeinner Guerra</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb">
                <li><Link href="/">Home</Link></li>
                <li className="active">About Us</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Clinician Biography & Studio Portrait */}
      <section>
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <div className="bg-light border rounded-1 overflow-hidden">
                <img
                  src="/images/doctor/dr-jeinner-guerra-studio.webp"
                  width={800}
                  height={1080}
                  decoding="async"
                  className="w-100"
                  style={{ aspectRatio: '20 / 27', height: 'auto', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                  alt="Dr. Jeinner Guerra in clinical dental coat and surgical loupes"
                />
                <div className="p-4 bg-white border-top">
                  <div className="fs-13 fw-bold id-color text-uppercase mb-1">Founder &amp; Lead Clinician</div>
                  <div className="h5 mb-1 text-dark">Dr. Jeinner Guerra</div>
                  <p className="fs-14 text-muted mb-3">
                    Cosmetic Dentistry · Porcelain Veneers · Oral Rehabilitation
                  </p>
                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="btn-plus"
                      aria-label="Follow Dr. Jeinner Guerra on Instagram"
                    >
                      <i className="fa-brands fa-instagram"></i>
                      <span>{siteConfig.instagramHandle}</span>
                    </a>
                    <a
                      href={siteConfig.facebookUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="btn-plus"
                      aria-label="Follow Dr. Jeinner Guerra on Facebook"
                    >
                      <i className="fa-brands fa-facebook-f"></i>
                      <span>Facebook</span>
                    </a>
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="btn-plus"
                      aria-label="Message clinic on WhatsApp"
                    >
                      <i className="fa-brands fa-whatsapp"></i>
                      <span>WhatsApp Concierge</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="subtitle s2 mb-3">Clinician Story &amp; Background</div>
              <h2 className="mb-3">Where Aesthetic Artistry Meets Disciplined Dental Science</h2>
              <p className="lead text-dark mb-3">
                Dr. Jeinner Guerra built his practice around a straightforward belief: patients deserve restorations that look completely natural up close, respect healthy tooth enamel, and stay comfortable for years—not hurried cosmetic templates.
              </p>
              <p className="mb-3">
                As a clinical faculty instructor at <strong>Biodentium Academy</strong> teaching international dentists advanced porcelain veneer techniques, Dr. Guerra approaches every case as both a practitioner and an educator. Every exam begins with clear diagnostic photography, digital scanning, and an honest conversation about what your teeth genuinely need before any ceramic or restorative step is recommended.
              </p>
              <p className="mb-4">
                To eliminate the communication gap common with outsourced dental labs, his practice integrates directly with <strong>Porcelainveneers LAB S.A.S.</strong>, alongside international clinical education collaborations in Spain and bilingual care serving patients traveling from the United States and worldwide.
              </p>

              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <div className="bg-color-op-1 rounded-1 p-3 h-100 border">
                    <h3 className="h6 mb-1 text-dark">Teaching &amp; Faculty</h3>
                    <p className="fs-14 text-muted mb-0">
                      International veneer instructor at Biodentium Academy focused on minimally invasive tooth preparation and adhesive protocols.
                    </p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="bg-color-op-1 rounded-1 p-3 h-100 border">
                    <h3 className="h6 mb-1 text-dark">In-House Ceramic Studio</h3>
                    <p className="fs-14 text-muted mb-0">
                      Direct collaboration with Porcelainveneers LAB S.A.S. for E.max lithium disilicate and monolithic zirconia restorations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <Link className="btn-main fx-slide" href="/booking">
                  <span>Book Consultation</span>
                </Link>
                <Link className="btn-main btn-line" href="/materials">
                  <span>Explore Ceramic Lab</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Clinical Principles (Distinct Dark Band) */}
      <section className="bg-dark text-light">
        <div className="container">
          <div className="row justify-content-center text-center mb-5">
            <div className="col-lg-8">
              <div className="subtitle id-color mb-2">Clinical Standards</div>
              <h2 className="text-white mb-2">Three Principles That Guide Every Case</h2>
              <p className="text-white op-8 mb-0">
                From single-tooth restorative repairs to full-arch ceramic smile rehabilitation, our clinical standards never compromise tooth longevity for speed.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {clinicalPillars.map((pillar) => (
              <div key={pillar.number} className="col-lg-4">
                <div
                  className="p-4 rounded-1 h-100"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                  }}
                >
                  <div className="fs-32 fw-bold text-info mb-2">{pillar.number}</div>
                  <h3 className="h5 text-white mb-2">{pillar.title}</h3>
                  <p className="fs-14 text-white op-8 mb-0">{pillar.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ceramic Studio Craftsmanship & Independent Research Ethos */}
      <section className="bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="bg-white border rounded-1 overflow-hidden h-100 d-flex flex-column">
                <img
                  src="/images/editorial/veneers-craft.jpg"
                  width={760}
                  height={507}
                  loading="lazy"
                  decoding="async"
                  className="w-100"
                  style={{ height: '240px', objectFit: 'cover' }}
                  alt="Hand-finished porcelain veneers arranged beside a ceramic shade guide"
                />
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="fs-12 fw-bold id-color text-uppercase mb-1">Material Precision</div>
                  <h2 className="h4 mb-2">Why Integrated Ceramic Engineering Matters</h2>
                  <p className="text-muted mb-3">
                    When shade matching and bite calibration happen under one roof rather than through mail-order prescriptions, restorations achieve natural enamel depth and smoother gingival margins—whether placing ultra-thin E.max veneers or high-strength zirconia crowns.
                  </p>
                  <div className="mt-auto">
                    <Link href="/materials" className="btn-plus">
                      <i className="fa fa-plus"></i>
                      <span>Compare E.max &amp; Zirconia Ceramics</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="bg-white border rounded-1 overflow-hidden h-100 d-flex flex-column">
                <img
                  src="/images/editorial/smile-lifestyle.jpg"
                  width={760}
                  height={507}
                  loading="lazy"
                  decoding="async"
                  className="w-100"
                  style={{ height: '240px', objectFit: 'cover', objectPosition: 'center top' }}
                  alt="Patient smiling comfortably after conservative cosmetic dental care"
                />
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="fs-12 fw-bold id-color text-uppercase mb-1">Patient Education &amp; Reviews</div>
                  <h2 className="h4 mb-2">Honest Evaluation of Oral Health Products</h2>
                  <p className="text-muted mb-3">
                    Patients routinely ask whether oral probiotics, whitening strips, or specialty rinses are safe around veneers and daily routines. We publish thorough ingredient analyses, dosage timelines, and refund breakdowns so you can make informed choices alongside routine hygiene.
                  </p>
                  <div className="mt-auto">
                    <Link href="/reviews" className="btn-plus">
                      <i className="fa fa-plus"></i>
                      <span>Read Clinician Product Reviews</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Contact & Next Steps */}
      <section>
        <div className="container">
          <div className="bg-color-op-1 border rounded-1 p-4 p-md-5">
            <div className="row g-4 align-items-center">
              <div className="col-lg-8">
                <div className="subtitle id-color mb-2">Patient Concierge &amp; Appointments</div>
                <h2 className="mb-2">Plan Your Visit or Virtual Smile Review With Dr. Guerra</h2>
                <p className="text-muted mb-0">
                  Clinic hours: <strong>{siteConfig.hours}</strong> · Bilingual support in English &amp; Español · Reach us directly at{' '}
                  <a href={siteConfig.phoneHref} className="fw-600 text-dark">{siteConfig.phone}</a> or{' '}
                  <a href={`mailto:${siteConfig.email}`} className="fw-600 text-dark">{siteConfig.email}</a>.
                </p>
              </div>
              <div className="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end">
                <Link href="/booking" className="btn-main fx-slide">
                  <span>Book Consultation</span>
                </Link>
                <Link href="/contact" className="btn-main btn-line">
                  <span>Contact Clinic</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
