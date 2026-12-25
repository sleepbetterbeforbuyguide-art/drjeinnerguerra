import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dr. Jeinner Guerra & Clinical Team — Cosmetic & Restorative Specialists',
  description:
    'Meet Dr. Jeinner Guerra and our bilingual clinical units covering ultra-thin porcelain veneers, Digital Smile Design, oral rehabilitation, and Porcelainveneers LAB S.A.S.',
  path: '/dentists',
  keywords: [
    'Dr. Jeinner Guerra team',
    'Biodentium Academy veneers instructor',
    'bilingual dentist Barranquilla',
  ],
});

export default function Dentists() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Dr. Guerra & Team', path: '/dentists' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1 className="wow fadeInUp">Dr. Jeinner Guerra &amp; Team</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Dr. Guerra &amp; Team</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 gy-5">
            <div className="col-md-12">
              <div className="bg-light rounded-1 relative overflow-hidden">
                <div className="abs end-0 bottom-0 p-5 fs-150 fw-bold op-1 lh-1 id-color">1
                </div>
                <div className="row g-0 align-items-center">
                  <div className="col-md-4">
                    <img src="/images/doctor/dr-jeinner-guerra.jpg" className="w-100 rounded" alt="Dr. Jeinner Guerra" />
                  </div>
                  <div className="col-md-8">
                    <div className="h-100 p-40">
                      <h3 className="mb-0">Dr. Jeinner Guerra</h3>
                      <p className="id-color">Founder · Cosmetic Dentistry, Veneers &amp; Oral Rehabilitation</p>

                      <h4>Specialization</h4>
                      <p>Cosmetic Dentistry, Ultra-Thin Porcelain Veneers (Lentes Cerámicos), Digital Smile Design &amp; Oral Rehabilitation</p>

                      <h4>International Teaching &amp; Credentials</h4>
                      <ul className="ul-check">
                        <li>Expert Faculty &amp; Clinical Instructor — Biodentium Academy (International Veneer Courses)</li>
                        <li>Minimally Invasive Ceramic Veneers &amp; Full-Mouth Aesthetic Rehabilitation</li>
                      </ul>

                      <h4>Focus</h4>
                      <ul className="ul-check">
                        <li>Bespoke Smile Makeovers for USA &amp; International Patients</li>
                        <li>Bilingual Clinical Care (English &amp; Español)</li>
                      </ul>

                      <div className="sc-icons mt-4">
                        <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                        <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
                        <Link href="/booking" aria-label="Book"><i className="fa-regular fa-calendar-check"></i></Link>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-12">
              <div className="bg-light rounded-1 relative overflow-hidden">
                <div className="abs end-0 bottom-0 p-5 fs-150 fw-bold op-1 lh-1 id-color">2
                </div>
                <div className="row g-0 align-items-center">
                  <div className="col-md-4">
                    <img src="/images/team/2.webp" className="w-100 rounded" alt="Oral Rehabilitation Unit" />
                  </div>
                  <div className="col-md-8">
                    <div className="h-100 p-40">
                      <h3 className="mb-0">Oral Rehabilitation &amp; Periodontics Unit</h3>
                      <p className="id-color">Restorative &amp; Gum Aesthetics</p>

                      <h4>Clinical Scope</h4>
                      <p>Comprehensive occlusal diagnostics, gum contouring, and periodontal preparation for long-lasting veneer and implant integration.</p>

                      <h4>Capabilities</h4>
                      <ul className="ul-check">
                        <li>Laser Gum Contouring &amp; Soft-Tissue Harmony</li>
                        <li>Implant-Supported Prosthetics &amp; Crowns</li>
                      </ul>

                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-12">
              <div className="bg-light rounded-1 relative overflow-hidden">
                <div className="abs end-0 bottom-0 p-5 fs-150 fw-bold op-1 lh-1 id-color">3
                </div>
                <div className="row g-0 align-items-center">
                  <div className="col-md-4">
                    <img src="/images/team/3.webp" className="w-100 rounded" alt="Digital Smile Design Studio" />
                  </div>
                  <div className="col-md-8">
                    <div className="h-100 p-40">
                      <h3 className="mb-0">Digital Smile Design &amp; Ceramic Lab</h3>
                      <p className="id-color">3D Diagnostics &amp; Master Ceramists</p>

                      <h4>Workflow</h4>
                      <p>Intraoral 3D scanning, facial proportion mapping, and hand-layered ceramic craftsmanship for natural translucency.</p>

                      <h4>Precision Standards</h4>
                      <ul className="ul-check">
                        <li>Digital Mock-Up Trial Before Final Bonding</li>
                        <li>Custom Shade &amp; Texture Matching</li>
                      </ul>

                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-12">
              <div className="bg-light rounded-1 relative overflow-hidden">
                <div className="abs end-0 bottom-0 p-5 fs-150 fw-bold op-1 lh-1 id-color">4
                </div>
                <div className="row g-0 align-items-center">
                  <div className="col-md-4">
                    <img src="/images/team/4.webp" className="w-100 rounded" alt="International Patient Concierge" />
                  </div>
                  <div className="col-md-8">
                    <div className="h-100 p-40">
                      <h3 className="mb-0">International Patient Concierge</h3>
                      <p className="id-color">USA &amp; Global Travel Coordination</p>

                      <h4>Support</h4>
                      <p>Dedicated bilingual coordinators guiding out-of-country patients from virtual pre-evaluation through post-treatment follow-up.</p>

                      <h4>Services</h4>
                      <ul className="ul-check">
                        <li>Virtual Photo &amp; Radiograph Pre-Screening</li>
                        <li>English &amp; Español Appointment Coordination</li>
                      </ul>

                    </div>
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
