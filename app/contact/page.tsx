import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Dr. Jeinner Guerra — Bilingual Dental Concierge',
  description:
    'Reach Dr. Jeinner Guerra’s clinic at Centro empresarial Las Americas III in Barranquilla, Colombia or connect via WhatsApp (+57 304 5936563) in English or Español.',
  path: '/contact',
  keywords: [
    'contact Dr. Jeinner Guerra',
    'Barranquilla cosmetic dentist address',
    'dental concierge WhatsApp',
  ],
});

export default function Contact() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1 className="wow fadeInUp">Contact Us</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Contact</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="subtitle">Get In Touch · {siteConfig.languages}</div>
              <h2 className="wow fadeInUp">Connect With Dr. Jeinner Guerra&apos;s Dental Concierge</h2>

              <p>Whether you are inquiring from the USA, Latin America, or Europe about porcelain veneers, Digital Smile Design, or virtual smile evaluations, our bilingual team is ready to assist you.</p>

              <div className="row g-4 gx-5">
                <div className="col-lg-6">
                  <div className="fw-bold text-dark"><i className="icofont-clock-time me-2 id-color-2"></i>Hours</div>
                  {siteConfig.hours}
                </div>

                <div className="col-lg-6">
                  <div className="fw-bold text-dark"><i className="icofont-location-pin me-2 id-color-2"></i>Clinic &amp; Concierge</div>
                  {siteConfig.address}
                </div>

                <div className="col-lg-6">
                  <div className="fw-bold text-dark"><i className="icofont-phone me-2 id-color-2"></i>Phone &amp; WhatsApp</div>
                  <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
                </div>

                <div className="col-lg-6">
                  <div className="fw-bold text-dark"><i className="icofont-envelope me-2 id-color-2"></i>Email</div>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
              </div>

            </div>

            <div className="col-lg-6">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
