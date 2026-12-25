import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Ceramic Materials & In-House Dental Lab — E.max & Zirconia',
  description:
    'Learn about the biocompatible dental ceramics used by Dr. Jeinner Guerra and Porcelainveneers LAB S.A.S., including E.max lithium disilicate veneers and zirconia oral rehabilitation crowns.',
  path: '/materials',
  keywords: [
    'E.max lithium disilicate veneers',
    'zirconia dental crowns oral rehabilitation',
    'Porcelainveneers LAB S.A.S.',
    'in-house ceramic dental lab',
  ],
});

export default function MaterialsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Materials & Ceramic Lab', path: '/materials' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">Biocompatible Dental Ceramics</div>
              <h1 className="wow fadeInUp">Materials &amp; Ceramic Lab</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Materials &amp; Lab</li>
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
                src="/images/editorial/veneers-craft.jpg"
                className="w-100 rounded-1"
                alt="E.max Lithium Disilicate Porcelain Veneers and Shade Guide"
              />
            </div>
            <div className="col-lg-6">
              <div className="subtitle id-color mb-2">Porcelainveneers LAB S.A.S.</div>
              <h2>In-House Ceramic Craftsmanship &amp; Digital Precision</h2>
              <p>
                Our integrated dental ceramics laboratory, <strong>Porcelainveneers LAB S.A.S.</strong>, works side by side with Dr. Jeinner Guerra to craft custom aesthetic restorations for our patients and partnering dentists—combining 3D CAD/CAM precision with hand-layered porcelain artistry.
              </p>
              <ul className="ul-check fw-600 mb-4">
                <li>Direct clinician-to-ceramist shade &amp; contour verification</li>
                <li>Ultra-thin 0.2–0.5 mm ceramic margin accuracy</li>
                <li>100% metal-free, biocompatible European &amp; global ceramics</li>
                <li>Predictable turnaround for USA &amp; international schedules</li>
              </ul>
              <Link href="/booking" className="btn-main"><span>Request Material Consultation</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-color-op-1">
        <div className="container">
          <div className="row g-4 justify-content-center mb-4">
            <div className="col-lg-8 text-center">
              <div className="subtitle mb-2">Core Restorative Materials</div>
              <h2>E.max Lithium Disilicate vs. Zirconia</h2>
              <p className="mb-0">
                Choosing the right ceramic depends on tooth position, biting load, and aesthetic translucency goals.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="bg-white p-40 rounded-1 h-100">
                <div className="subtitle id-color mb-2">Front Smile Aesthetics</div>
                <h3 className="mb-3">E.max Ceramic (Lithium Disilicate)</h3>
                <p>
                  E.max is an all-ceramic glass-ceramic system prized for exceptional optical translucency. Porcelain can be hand-layered over the framework to replicate natural enamel depth, subtle opalescence, and lifelike edge light transmission.
                </p>
                <ul className="ul-check mb-4">
                  <li>Ideal for ultra-thin porcelain veneers (lentes cerámicos)</li>
                  <li>Minimal-prep enamel bonding with high stain resistance</li>
                  <li>Seamless match alongside natural surrounding teeth</li>
                </ul>
                <Link href="/blog/emax-vs-zirconia-porcelain-veneers-crowns-comparison" className="btn-plus">
                  <i className="fa fa-plus"></i>
                  <span>Read E.max vs. Zirconia guide</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="bg-white p-40 rounded-1 h-100">
                <div className="subtitle id-color mb-2">Strength &amp; Oral Rehabilitation</div>
                <h3 className="mb-3">Zirconia (Zirconio)</h3>
                <p>
                  Zirconia is a high-strength white crystalline ceramic engineered for heavy chewing loads without any metal substructure. It serves as the premier restorative material for posterior crowns, fixed bridges, and full-mouth oral rehabilitation.
                </p>
                <ul className="ul-check mb-4">
                  <li>Superior flexural strength for molars and implant crowns</li>
                  <li>Zero dark metal margins at the gumline</li>
                  <li>Excellent long-term wear resistance in bite rehabilitation</li>
                </ul>
                <Link href="/services/restorative-dentistry" className="btn-plus">
                  <i className="fa fa-plus"></i>
                  <span>Explore Oral Rehabilitation</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
