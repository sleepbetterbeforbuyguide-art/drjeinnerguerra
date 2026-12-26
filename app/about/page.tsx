import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Dr. Jeinner Guerra — Cosmetic Dentistry & Ceramic Studio',
  description:
    'Learn about Dr. Jeinner Guerra (@odjeinnerguerra), international porcelain veneer instructor, Digital Smile Design specialist, and founder of Porcelainveneers LAB S.A.S.',
  path: '/about',
  keywords: [
    'About Dr. Jeinner Guerra',
    'odjeinnerguerra cosmetic dentist',
    'Porcelainveneers LAB S.A.S.',
    'Barranquilla smile design dentist',
  ],
});

export default function About() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1 className="wow fadeInUp">About Us</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">About Us</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 gx-5 align-items-center">
            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-6">
                  <div className="row g-4">
                    <div className="col-lg-12">
                      <div className=" rounded-1 overflow-hidden wow zoomIn">
                        <img src="/images/misc/p1.webp" className="w-100 wow scaleIn" alt="Dental Consultation" />
                      </div>
                    </div>

                  </div>
                </div>
                <div className="col-6">
                  <div className="row g-4">
                    <div className="spacer-single sm-hide"></div>

                    <div className="col-lg-12">
                      <div className=" rounded-1 overflow-hidden wow zoomIn" data-wow-delay=".3s">
                        <img src="/images/misc/p2.webp" className="w-100 wow scaleIn" alt="Patient Dental Care" data-wow-delay=".3s" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="me-lg-3">
                <div className="subtitle s2 mb-3 wow fadeInUp" data-wow-delay=".0s">About Dr. Jeinner Guerra</div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">Precision Smile Design &amp; Minimally Invasive Aesthetics</h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">Dr. Jeinner Guerra (@odjeinnerguerra) is dedicated to crafting natural, confident smiles through ultra-thin porcelain veneers (lentes cerámicos), Digital Smile Design, and comprehensive oral rehabilitation—welcoming patients from the USA and worldwide.</p>
                <ul className="ul-check text-dark cols-2 fw-600 mb-4 wow fadeInUp" data-wow-delay=".6s">
                  <li>Ultra-Thin Porcelain Veneers</li>
                  <li>3D Digital Smile Design</li>
                  <li>Bilingual Care (English &amp; Español)</li>
                  <li>International Patient Concierge</li>
                </ul>

                <Link className="btn-main fx-slide wow fadeInUp" data-wow-delay=".8s" href="/booking"><span>Book Consultation</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-color-op-1">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="bg-white rounded-1 p-4 p-md-5">
                <div className="row g-4 align-items-center">
                  <div className="col-md-4 text-center">
                    <img
                      src="/images/doctor/dr-jeinner-guerra-studio.webp"
                      width={800}
                      height={1080}
                      decoding="async"
                      className="rounded-1 w-100"
                      style={{ maxWidth: '240px', height: 'auto', aspectRatio: '20 / 27', objectFit: 'cover', objectPosition: 'center top' }}
                      alt="Dr. Jeinner Guerra studio portrait in clinical coat"
                    />
                  </div>
                  <div className="col-md-8">
                    <div className="subtitle id-color mb-2">Founder &amp; Lead Specialist</div>
                    <h3 className="mb-1">Dr. Jeinner Guerra</h3>
                    <p className="fw-600 mb-3">Cosmetic Dentistry, Porcelain Veneers (Lentes Cerámicos) &amp; Oral Rehabilitation</p>
                    <p className="mb-3">
                      Practicing at Centro Empresarial Las Américas III in Barranquilla, Colombia with his in-house ceramic laboratory (<strong>Porcelainveneers LAB S.A.S.</strong>) and collaborating internationally in Madrid, Spain—including faculty instruction at Biodentium Academy—Dr. Jeinner Guerra leads a bilingual team welcoming patients from across the USA and worldwide.
                    </p>
                    <Link href="/dentists" className="btn-main me-2"><span>Full Profile</span></Link>
                    <Link href="/booking" className="btn-main btn-line"><span>Book Consultation</span></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row gy-4 gx-5 align-items-center">
            <div className="col-lg-6">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">Why Choose Our Practice</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Artistry, Technology &amp; Bilingual Patient Care</h2>
              <p className="wow fadeInUp" data-wow-delay=".4s">From virtual smile previews before your flight to master ceramist craftsmanship in our studio, every detail is engineered for natural aesthetics and predictable comfort.</p>

              <div className="border-bottom mb-4"></div>

              <div className="row g-4">
                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h3 className="h5">Academy Educator</h3>
                      <p className="mb-0">International veneer instructor training cosmetic dentists worldwide.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h3 className="h5">Digital Smile Design</h3>
                      <p className="mb-0">3D scanning and mock-up previews so you see your new smile first.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h3 className="h5">Minimal-Prep Philosophy</h3>
                      <p className="mb-0">Preserving healthy natural tooth structure with ultra-thin ceramics.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h3 className="h5">USA &amp; Global Concierge</h3>
                      <p className="mb-0">Seamless bilingual scheduling in English and Español for traveling patients.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <div className="col-lg-6">
              <div className="row g-4 align-items-center">
                <div className="col-6 text-end">
                  <div className="w-80 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/editorial/veneers-craft.jpg" className="w-100 wow scaleIn" style={{ aspectRatio: '4 / 3', objectFit: 'cover' }} alt="Porcelain Veneers and Shade Guide" />
                  </div>
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/editorial/digital-smile-3d.jpg" className="w-100 wow scaleIn" style={{ aspectRatio: '4 / 3', objectFit: 'cover' }} alt="3D Digital Smile Design Studio" />
                  </div>
                </div>

                <div className="col-6">
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/editorial/smile-lifestyle.jpg" className="w-100 wow scaleIn" style={{ aspectRatio: '4 / 5', objectFit: 'cover', objectPosition: 'center top' }} alt="Natural Confident Smile Design Result" />
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
