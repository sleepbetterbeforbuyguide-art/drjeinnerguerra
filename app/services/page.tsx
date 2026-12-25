import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Cosmetic, Restorative & Smile Design Dental Services',
  description:
    'Explore ultra-thin porcelain veneers (lentes cerámicos), Digital Smile Design, E.max & Zirconia ceramic lab restorations, oral rehabilitation, and orthodontics.',
  path: '/services',
  keywords: [
    'cosmetic dentistry services',
    'porcelain veneers and oral rehabilitation',
    'Digital Smile Design Barranquilla',
    'E.max and zirconia ceramic lab',
  ],
});

export default function Services() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1 className="wow fadeInUp">Our Services</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Our Services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <section>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="hover">
                <div className="bg-color-op-1 h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-1.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h2 className="h4">General Dentistry</h2>
                    <p>Complete oral care for every smile with cleanings, exams, and more.</p>
                    <Link className="btn-plus" href="/services/general-dentistry">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="hover">
                <div className="bg-color-op-1 h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-2.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h2 className="h4">Cosmetic Dentistry</h2>
                    <p>Enhance your smile’s beauty with whitening, veneers, and more.</p>
                    <Link className="btn-plus" href="/services/cosmetic-dentistry">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="h-100 rounded-1" data-bgimage="url(/images/misc/s3.webp) center">
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="hover">
                <div className="bg-color-op-1 h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-3.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h2 className="h4">E.max &amp; Zirconia Lab</h2>
                    <p>Custom translucent ceramics crafted in-house by Porcelainveneers LAB S.A.S.</p>
                    <Link className="btn-plus" href="/materials">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="hover">
                <div className="bg-color-op-1 h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-4.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h2 className="h4">Restorative Dentistry</h2>
                    <p>Repair and restore your teeth for lasting comfort and function.</p>
                    <Link className="btn-plus" href="/services/restorative-dentistry">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="h-100 rounded-1" data-bgimage="url(/images/misc/s2.webp) center">
              </div>
            </div>
            
            {/* Added extra items to complete the grid based on pattern */}
            <div className="col-lg-3 col-md-6">
                <div className="hover">
                    <div className="bg-color-op-1 h-100 p-40 rounded-1">
                        <img src="/images/icons/tooth-1.png" className="w-70px mb-3 wow scaleIn" alt="" />
                        <div className="relative mt-4 wow fadeInUp">
                            <h2 className="h4">Preventive Dentistry</h2>
                            <p>Prevent problems before they start with our comprehensive care.</p>
                            <Link className="btn-plus" href="/services/preventive-dentistry">
                                <i className="fa fa-plus"></i>
                                <span>Read more</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-lg-3 col-md-6">
                <div className="hover">
                    <div className="bg-color-op-1 h-100 p-40 rounded-1">
                        <img src="/images/icons/tooth-2.png" className="w-70px mb-3 wow scaleIn" alt="" />
                        <div className="relative mt-4 wow fadeInUp">
                            <h2 className="h4">Orthodontics</h2>
                            <p>Straighten your teeth and correct your bite with modern solutions.</p>
                            <Link className="btn-plus" href="/services/orthodontics">
                                <i className="fa fa-plus"></i>
                                <span>Read more</span>
                            </Link>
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
