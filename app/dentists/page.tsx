import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dr. Jeinner Guerra — Cosmetic & Restorative Dentist',
  description:
    'Meet Dr. Jeinner Guerra, cosmetic dentist and clinical educator specializing in ultra-thin porcelain veneers, Digital Smile Design, and oral rehabilitation.',
  path: '/dentists',
  keywords: [
    'Dr. Jeinner Guerra',
    'Biodentium Academy veneers instructor',
    'bilingual cosmetic dentist Barranquilla',
  ],
});

export default function Dentists() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Dr. Jeinner Guerra', path: '/dentists' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1 className="wow fadeInUp">Dr. Jeinner Guerra</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Dr. Jeinner Guerra</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-md-12">
              <div className="bg-light rounded-1 relative overflow-hidden border">
                <div className="row g-0 align-items-center">
                  <div className="col-md-4">
                    <img
                      src="/images/doctor/dr-jeinner-guerra-studio.webp"
                      width={800}
                      height={1080}
                      decoding="async"
                      className="w-100 rounded"
                      style={{ height: 'auto', objectFit: 'cover' }}
                      alt="Dr. Jeinner Guerra studio portrait in white dental coat"
                    />
                  </div>
                  <div className="col-md-8">
                    <div className="h-100 p-40">
                      <h2 className="h3 mb-0">Dr. Jeinner Guerra</h2>
                      <p className="id-color">Founder · Cosmetic Dentistry, Veneers &amp; Oral Rehabilitation</p>

                      <h3 className="h4">Specialization</h3>
                      <p>Cosmetic Dentistry, Ultra-Thin Porcelain Veneers (Lentes Cerámicos), Digital Smile Design &amp; Oral Rehabilitation backed by our in-house laboratory <strong>Porcelainveneers LAB S.A.S.</strong></p>

                      <h3 className="h4">International Teaching &amp; Credentials</h3>
                      <ul className="ul-check">
                        <li>Expert Faculty &amp; Clinical Instructor — Biodentium Academy (International Veneer Courses)</li>
                        <li>Minimally Invasive Ceramic Veneers &amp; Full-Mouth Aesthetic Rehabilitation</li>
                      </ul>

                      <h3 className="h4">Clinical Focus</h3>
                      <ul className="ul-check">
                        <li>Bespoke Smile Makeovers for USA &amp; International Patients</li>
                        <li>Bilingual Clinical Care (English &amp; Español)</li>
                      </ul>

                      <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
                        <Link href="/booking" className="btn-main">
                          <span>Book Consultation</span>
                        </Link>
                        <div className="sc-icons d-inline-flex gap-2">
                          <a href={siteConfig.instagramUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="Instagram" title="Instagram"><i className="fa-brands fa-instagram"></i><span className="visually-hidden">Instagram</span></a>
                          <a href={siteConfig.whatsappUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><i className="fa-brands fa-whatsapp"></i><span className="visually-hidden">WhatsApp</span></a>
                        </div>
                      </div>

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
