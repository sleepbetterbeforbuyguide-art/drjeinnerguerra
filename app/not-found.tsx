import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description:
    'The page you are looking for could not be found. Explore Dr. Jeinner Guerra’s porcelain veneers, Digital Smile Design, and patient guides.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <section
        className="bg-color-op-1"
        style={{ paddingTop: '130px', paddingBottom: '70px' }}
      >
        <div className="container">
          <div className="bg-white rounded-1 p-4 p-md-5 shadow-sm">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-lg-7">
                <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-color-op-1 mb-3">
                  <img
                    src="/favicon.svg"
                    alt="Dr. Jeinner Guerra Crest"
                    style={{ width: '20px', height: '20px', display: 'block' }}
                  />
                  <span className="fw-600 fs-14 id-color">Error 404 · Page Not Found</span>
                </div>

                <div
                  className="fw-bold mb-2"
                  style={{
                    fontSize: 'clamp(56px, 7vw, 84px)',
                    lineHeight: 0.95,
                    letterSpacing: '-0.03em',
                    color: '#4a6b9a',
                  }}
                >
                  404
                </div>

                <h1 className="mb-3">We Couldn&apos;t Find That Page</h1>

                <p className="mb-4 op-8" style={{ maxWidth: '520px' }}>
                  The page you are looking for may have moved or been retired. Use the options below to return home, explore our porcelain veneer treatments, or schedule a bilingual consultation.
                </p>

                <div className="d-flex flex-wrap gap-3">
                  <Link href="/" className="btn-main fx-slide">
                    <span>Back to Homepage</span>
                  </Link>
                  <Link
                    href="/booking"
                    className="btn-main fx-slide"
                    style={{
                      backgroundColor: '#1b2430',
                      color: '#ffffff',
                    }}
                  >
                    <span>Book Consultation</span>
                  </Link>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="rounded-1 overflow-hidden">
                  <img
                    src="/images/editorial/digital-smile-3d.jpg"
                    alt="3D Digital Smile Design Studio"
                    className="w-100"
                    style={{ aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: '60px', paddingBottom: '70px' }}>
        <div className="container">
          <div className="row justify-content-center mb-4">
            <div className="col-lg-8 text-center">
              <div className="subtitle id-color mb-2">Helpful Destinations</div>
              <h2>Continue Exploring {siteConfig.brandName}</h2>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="border p-4 rounded-1 h-100 d-flex flex-column bg-white">
                <img src="/images/icons/tooth-2.png" className="w-50px mb-3" alt="" />
                <h3 className="h4 mb-2">Porcelain Veneers</h3>
                <p className="mb-3 op-8 flex-grow-1">
                  Ultra-thin lentes cerámicos &amp; Digital Smile Design crafted for natural aesthetics.
                </p>
                <Link href="/services/cosmetic-dentistry" className="btn-plus">
                  <i className="fa fa-plus"></i>
                  <span>Explore veneers</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="border p-4 rounded-1 h-100 d-flex flex-column bg-white">
                <img src="/images/icons/tooth-4.png" className="w-50px mb-3" alt="" />
                <h3 className="h4 mb-2">E.max &amp; Zirconia Lab</h3>
                <p className="mb-3 op-8 flex-grow-1">
                  Learn about our ceramic materials and in-house Porcelainveneers LAB S.A.S.
                </p>
                <Link href="/materials" className="btn-plus">
                  <i className="fa fa-plus"></i>
                  <span>View materials</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="border p-4 rounded-1 h-100 d-flex flex-column bg-white">
                <img src="/images/icons/tooth-1.png" className="w-50px mb-3" alt="" />
                <h3 className="h4 mb-2">Dental Reviews</h3>
                <p className="mb-3 op-8 flex-grow-1">
                  Evidence-based dentist evaluations of oral health supplements and veneer-safe daily care.
                </p>
                <Link href="/reviews" className="btn-plus">
                  <i className="fa fa-plus"></i>
                  <span>Read reviews</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="border p-4 rounded-1 h-100 d-flex flex-column bg-white">
                <img src="/images/icons/tooth-3.png" className="w-50px mb-3" alt="" />
                <h3 className="h4 mb-2">Contact Concierge</h3>
                <p className="mb-3 op-8 flex-grow-1">
                  Speak with our English &amp; Español team in Barranquilla or via WhatsApp.
                </p>
                <Link href="/contact" className="btn-plus">
                  <i className="fa fa-plus"></i>
                  <span>Get in touch</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
