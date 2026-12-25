import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description:
    'The page you are looking for could not be found. Explore Dr. Jeinner Guerra’s porcelain veneers, Digital Smile Design, and patient guides.',
};

export default function NotFound() {
  return (
    <>
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="mb-3 d-inline-flex align-items-center justify-content-center">
                <img
                  src="/favicon.svg"
                  alt="Dr. Jeinner Guerra Crest"
                  style={{ width: '56px', height: '56px' }}
                />
              </div>
              <div className="subtitle id-color mb-2">Error 404 · Page Not Found</div>
              <h1 className="wow fadeInUp">This Page Isn&apos;t Here</h1>
              <p className="lead mb-4 op-8">
                The link may have moved or been retired. Use the quick links below to explore our porcelain veneer treatments, ceramic lab, or schedule a bilingual consultation.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Link href="/" className="btn-main fx-slide">
                  <span>Back to Homepage</span>
                </Link>
                <Link href="/booking" className="btn-main btn-line fx-slide">
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 justify-content-center mb-4">
            <div className="col-lg-7 text-center">
              <div className="subtitle id-color mb-2">Helpful Destinations</div>
              <h2>Continue Exploring {siteConfig.brandName}</h2>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="bg-color-op-1 p-4 rounded-1 h-100 d-flex flex-column">
                <img src="/images/icons/tooth-2.png" className="w-50px mb-3" alt="" />
                <h4>Porcelain Veneers</h4>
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
              <div className="bg-color-op-1 p-4 rounded-1 h-100 d-flex flex-column">
                <img src="/images/icons/tooth-4.png" className="w-50px mb-3" alt="" />
                <h4>E.max &amp; Zirconia Lab</h4>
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
              <div className="bg-color-op-1 p-4 rounded-1 h-100 d-flex flex-column">
                <img src="/images/icons/tooth-1.png" className="w-50px mb-3" alt="" />
                <h4>Patient Guides</h4>
                <p className="mb-3 op-8 flex-grow-1">
                  In-depth 2027 dental guides on timelines, materials, and veneer aftercare.
                </p>
                <Link href="/blog" className="btn-plus">
                  <i className="fa fa-plus"></i>
                  <span>Read guides</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="bg-color-op-1 p-4 rounded-1 h-100 d-flex flex-column">
                <img src="/images/icons/tooth-3.png" className="w-50px mb-3" alt="" />
                <h4>Contact Concierge</h4>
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
