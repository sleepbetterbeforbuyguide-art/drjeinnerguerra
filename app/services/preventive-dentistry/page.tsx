import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Preventive Dentistry & Enamel Protection',
  description:
    'Preventive dental care, periodontal hygiene, digital X-ray diagnostics, and non-abrasive porcelain veneer maintenance with Dr. Jeinner Guerra.',
  path: '/services/preventive-dentistry',
  keywords: [
    'porcelain veneers maintenance hygiene',
    'preventive dentistry nightguards',
    'enamel protection dental care',
  ],
});

export default function PreventiveDentistry() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: 'Preventive Dentistry & Ceramic Maintenance',
          description:
            'Periodontal hygiene, non-abrasive porcelain polishing, digital screenings, and custom protective occlusal nightguards.',
          path: '/services/preventive-dentistry',
          serviceType: 'Preventive Dental Care',
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Preventive Dentistry', path: '/services/preventive-dentistry' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1 className="wow fadeInUp">Preventive Dentistry</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li className="active">Preventive Dentistry</li>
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
                <div className="col-lg-6">
                  <div className="relative rounded-1 overflow-hidden wow zoomIn">
                    <img src="/images/misc/p1.webp" className="w-100 wow scaleIn" alt="Preventive Dental Examination" />
                    <div className="de-overlay-gradient-color h-50 top-50"></div>
                  </div>
                </div>
                <div className="col-lg-6" data-wow-delay=".3s">
                  <div className="relative rounded-1 overflow-hidden wow zoomIn">
                    <img src="/images/misc/p2.webp" className="w-100 wow scaleIn" alt="Preventive Hygiene Consultation" />
                    <div className="de-overlay-gradient-color h-50 top-50"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="ps-lg-3">
                <div className="subtitle id-color wow fadeInUp" data-wow-delay=".2s">Preventive Dentistry</div>
                <h2 className="wow fadeInUp" data-wow-delay=".4s">Protecting Enamel, Gums &amp; Ceramic Restorations</h2>
                <p className="mb-0 wow fadeInUp" data-wow-delay=".6s">Long-lasting cosmetic dentistry starts with healthy gums and preserved natural enamel. Our preventive protocols combine ultrasonic hygiene, digital diagnostics, bite monitoring, and ceramic-safe polishing to keep both natural teeth and porcelain veneers thriving for years.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-color-op-1">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">Why Choose Us</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Why Choose Our Preventive Care?</h2>
            </div>

            <div className="col-lg-7">
              <div className="row g-4">
                <div className="col-md-6 wow fadeInUp" data-wow-delay=".3s">
                  <div className="relative">
                    <span className="abs w-70px p-3 circle bg-color d-block">
                      <img src="/images/ui/check-white.png" className="w-100" alt="" />
                    </span>
                    <div className="ps-90">
                      <h3 className="h5">Veneer-Safe Hygiene</h3>
                      <p className="mb-0">Non-abrasive polishing pastes and ceramic-safe instruments protect porcelain gloss and margins.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 wow fadeInUp" data-wow-delay=".3s">
                  <div className="relative">
                    <span className="abs w-70px p-3 circle bg-color d-block">
                      <img src="/images/ui/check-white.png" className="w-100" alt="" />
                    </span>
                    <div className="ps-90">
                      <h3 className="h5">Periodontal Precision</h3>
                      <p className="mb-0">Early gum inflammation screening preserves pink, symmetrical gingival contours.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 wow fadeInUp" data-wow-delay=".3s">
                  <div className="relative">
                    <span className="abs w-70px p-3 circle bg-color d-block">
                      <img src="/images/ui/check-white.png" className="w-100" alt="" />
                    </span>
                    <div className="ps-90">
                      <h3 className="h5">Enamel Conservation</h3>
                      <p className="mb-0">Targeted remineralization and early decay detection prevent invasive restorations.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 wow fadeInUp" data-wow-delay=".3s">
                  <div className="relative">
                    <span className="abs w-70px p-3 circle bg-color d-block">
                      <img src="/images/ui/check-white.png" className="w-100" alt="" />
                    </span>
                    <div className="ps-90">
                      <h3 className="h5">Digital Diagnostics</h3>
                      <p className="mb-0">Low-dose digital X-rays and 3D scans track root health, bone support, and bite wear.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 wow fadeInUp" data-wow-delay=".3s">
                  <div className="relative">
                    <span className="abs w-70px p-3 circle bg-color d-block">
                      <img src="/images/ui/check-white.png" className="w-100" alt="" />
                    </span>
                    <div className="ps-90">
                      <h3 className="h5">Bruxism Nightguards</h3>
                      <p className="mb-0">Custom hard-acrylic occlusal guards shield natural teeth and ceramics from nighttime grinding.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 wow fadeInUp" data-wow-delay=".3s">
                  <div className="relative">
                    <span className="abs w-70px p-3 circle bg-color d-block">
                      <img src="/images/ui/check-white.png" className="w-100" alt="" />
                    </span>
                    <div className="ps-90">
                      <h3 className="h5">Written Aftercare Guides</h3>
                      <p className="mb-0">Clear English home-care instructions coordinated for every preventive and cosmetic patient.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="subtitle wow fadeInUp mb-3">Preventive Dentistry</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Preventive Treatments We Offer</h2>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="border-gray p-40 h-100 rounded-1">
                <div className="relative wow fadeInUp">
                  <h3 className="h4">Ultrasonic Cleanings &amp; Exams</h3>
                  <p className="mb-0">Thorough plaque and calculus removal paired with comprehensive periodontal and restorative checkups.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="border-gray p-40 h-100 rounded-1">
                <div className="relative wow fadeInUp">
                  <h3 className="h4">Veneer Margin Polishing</h3>
                  <p className="mb-0">Gentle non-abrasive finishing around ceramic margins to keep porcelain smooth and stain-free.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="border-gray p-40 h-100 rounded-1">
                <div className="relative wow fadeInUp">
                  <h3 className="h4">Occlusal Nightguards</h3>
                  <p className="mb-0">Custom-fitted protective splints designed to prevent chipping from clenching or sleep bruxism.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="border-gray p-40 h-100 rounded-1">
                <div className="relative wow fadeInUp">
                  <h3 className="h4">Digital X-Rays &amp; 3D Scans</h3>
                  <p className="mb-0">High-resolution imaging to verify root health, bone levels, and subtle bite changes early.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="border-gray p-40 h-100 rounded-1">
                <div className="relative wow fadeInUp">
                  <h3 className="h4">Desensitizing &amp; Fluoride Care</h3>
                  <p className="mb-0">Clinician-grade mineral support to strengthen exposed enamel and ease cold sensitivity.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="border-gray p-40 h-100 rounded-1">
                <div className="relative wow fadeInUp">
                  <h3 className="h4">Bite &amp; Wear Monitoring</h3>
                  <p className="mb-0">Regular occlusal equilibration checks to keep chewing forces balanced across natural and restored teeth.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-color text-light pt-50 pb-50">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-9">
              <h3 className="mb-0 fs-32">Protect Your Smile Long-Term</h3>
              <p className="mb-0">Schedule a preventive evaluation, veneer checkup, or custom nightguard fitting with our clinical team.</p>
            </div>
            <div className="col-lg-3 text-lg-end">
              <Link className="btn-main fx-slide btn-line" href="/booking"><span>Book Consultation</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
