import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { buildBreadcrumbSchema, buildPageMetadata, buildPublisherSchema } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dental Veneers Training & Clinical Courses — Dr. Jeinner Guerra',
  description:
    'Hands-on cosmetic dentistry and porcelain veneer education led by Dr. Jeinner Guerra, including minimally invasive preparation, Digital Smile Design, and clinical photography.',
  path: '/courses',
  keywords: [
    'porcelain veneers training course',
    'Digital Smile Design dental education',
    'Dr. Jeinner Guerra Biodentium Academy',
    'minimally invasive veneers course',
  ],
});

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Porcelain Veneers & Digital Smile Design Clinical Training',
  description:
    'Hands-on continuing dental education covering minimally invasive preparation, Digital Smile Design mock-up workflows, rubber-dam adhesive cementation, and dental photography.',
  provider: {
    '@type': 'Person',
    '@id': `${siteConfig.domain}/#doctor`,
    name: 'Dr. Jeinner Guerra',
    sameAs: siteConfig.instagramUrl,
  },
  publisher: buildPublisherSchema(),
  inLanguage: ['es', 'en'],
  url: `${siteConfig.domain}/courses/`,
};

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={courseJsonLd} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Courses & Clinical Training', path: '/courses' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">Continuing Dental Education</div>
              <h1 className="wow fadeInUp">Courses &amp; Clinical Training</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Courses</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <img
                src="/images/editorial/digital-smile-3d.jpg"
                className="w-100 rounded-1"
                alt="3D Digital Smile Design Clinical Education"
              />
            </div>
            <div className="col-lg-6">
              <div className="subtitle id-color mb-2">For Dentists &amp; Aesthetic Clinicians</div>
              <h2>Porcelain Veneers &amp; Smile Design Training</h2>
              <p>
                In addition to clinical practice in Barranquilla, Colombia, Dr. Jeinner Guerra ({siteConfig.instagramHandle}) teaches intensive continuing education courses for dentists in Colombia and Spain—including hands-on clinical modules as faculty at Biodentium Academy.
              </p>
              <ul className="ul-check fw-600 mb-4">
                <li>Minimally invasive tooth preparation &amp; enamel preservation</li>
                <li>Digital Smile Design (DSD) planning &amp; silicone mock-up workflows</li>
                <li>Adhesive cementation protocols under rubber-dam isolation</li>
                <li>Clinical dental photography for lab communication &amp; case documentation</li>
              </ul>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="nofollow noopener noreferrer" className="btn-main me-2">
                <span>Inquire About Upcoming Dates</span>
              </a>
              <Link href="/contact" className="btn-main btn-line">
                <span>Contact Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
