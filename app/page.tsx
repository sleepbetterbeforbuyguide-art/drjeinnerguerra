import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dr. Jeinner Guerra | Porcelain Veneers & Smile Design',
  absoluteTitle: true,
  description: siteConfig.description,
  path: '/',
  keywords: [
    'porcelain veneers Barranquilla',
    'lentes cerámicos Dr. Jeinner Guerra',
    'Digital Smile Design 3D mockup',
    'porcelain veneers for US patients',
    'E.max veneers and oral rehabilitation',
  ],
});

const homeHowToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Get Custom Porcelain Veneers with Digital Smile Design',
  description:
    'Step-by-step clinical protocol followed by Dr. Jeinner Guerra for minimal-prep porcelain veneers and international patient care.',
  totalTime: 'P7D',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Virtual Review & 3D Scan',
      text: 'Start from the USA or locally with smile photo screening, diagnostic X-rays, and micron-accurate 3D intraoral scanning.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Digital Smile Mock-Up',
      text: 'Preview custom tooth proportions and shade in-mouth with a temporary prototype before final ceramic work begins.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Ceramic Veneer Artistry',
      text: 'Ultra-thin porcelain lentes cerámicos (0.2–0.5 mm) are hand-layered in Porcelainveneers LAB S.A.S. for natural translucency.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Bite Balance & Aftercare',
      text: 'Precision occlusal equilibration, custom protective nightguards, and complete clinical records for ongoing care.',
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeHowToSchema} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }])} />
      <section id="section-intro" className="text-light no-top no-bottom relative overflow-hidden">
        <div className="relative">
          <div className="abs abs-centered w-100 z-2">
            <div className="container">
              <div className="row g-4 align-items-center justify-content-between">
                <div className="col-lg-7">
                  <div className="spacer-single sm-hide"></div>
                  <div className="subtitle">Dr. Jeinner Guerra · {siteConfig.languages}</div>
                  <h1>Crafting Natural Smiles With Porcelain Veneers &amp; Digital Smile Design</h1>
                  <Link className="btn-main btn-line fx-slide" href="/booking"><span>Book Consultation</span></Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mh-800">
            <div className="swiper wow scaleIn">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="swiper-inner relative overflow-hidden">
                    <img
                      src="/images/slider/1.jpg"
                      width={1440}
                      height={960}
                      alt="Dr. Jeinner Guerra — Porcelain Veneers and Digital Smile Design"
                      fetchPriority="high"
                      decoding="sync"
                      className="hero-slide-img"
                    />
                    <div className="sw-overlay op-5"></div>
                    <div className="gradient-edge-left z-2"></div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="swiper-inner" style={{ backgroundImage: 'url(/images/slider/2.jpg)', backgroundPosition: 'center', backgroundSize: 'cover', backgroundRepeat: 'no-repeat' }}>
                    <div className="sw-overlay op-5"></div>
                    <div className="gradient-edge-left z-2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark text-light pt-50 pb-30">
        <div className="container relative">
          <div className="row g-4 grid-divider">
            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex align-items-start justify-content-start justify-content-md-center">
                <i className="fs-60 id-color icon_phone flex-shrink-0"></i>
                <div className="ms-3 min-w-0">
                  <h2 className="fs-18 mb-0">Patient Concierge &amp; WhatsApp</h2>
                  <p className="mb-0">Call: {siteConfig.phone}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex align-items-start justify-content-start justify-content-md-center">
                <i className="fs-60 id-color icon_clock flex-shrink-0"></i>
                <div className="ms-3 min-w-0">
                  <h2 className="fs-18 mb-0">Consultation Hours</h2>
                  <p className="mb-0">{siteConfig.hours}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex align-items-start justify-content-start justify-content-md-center">
                <i className="fs-60 id-color icon_mail flex-shrink-0"></i>
                <div className="ms-3 min-w-0">
                  <h2 className="fs-18 mb-0">Email Us</h2>
                  <p className="mb-0">{siteConfig.email}</p>
                </div>
              </div>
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
                        <img src="/images/misc/p1.webp" width={580} height={783} decoding="async" className="w-100 wow scaleIn" style={{ height: 'auto' }} alt="Dental Consultation at Dr. Jeinner Guerra Studio" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="row g-4">
                    <div className="spacer-single sm-hide"></div>
                    <div className="col-lg-12">
                      <div className=" rounded-1 overflow-hidden wow zoomIn" data-wow-delay=".3s">
                        <img src="/images/misc/p2.webp" width={580} height={783} decoding="async" className="w-100 wow scaleIn" style={{ height: 'auto' }} alt="Comfortable Patient Care" data-wow-delay=".3s" />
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
                <p className="wow fadeInUp" data-wow-delay=".4s">Internationally recognized for ultra-thin porcelain veneers (lentes cerámicos) and oral rehabilitation, Dr. Jeinner Guerra ({siteConfig.instagramHandle}) blends digital facial harmony with gentle, preservative dentistry for patients from the USA and around the world.</p>
                <ul className="ul-check text-dark cols-2 fw-600 mb-4 wow fadeInUp" data-wow-delay=".6s">
                  <li>Ultra-Thin Ceramic Veneers</li>
                  <li>3D Digital Smile Design</li>
                  <li>Bilingual Care (English &amp; Español)</li>
                  <li>US &amp; International Patient Concierge</li>
                </ul>

                <Link className="btn-main fx-slide wow fadeInUp" data-wow-delay=".8s" href="/booking"><span>Book Consultation</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-color-op-1">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="subtitle wow fadeInUp mb-3">Signature Treatments</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Aesthetic &amp; Restorative Excellence</h2>
              <p className="col-lg-8 offset-lg-2 mb-0 wow fadeInUp">Every smile transformation is custom-planned around facial proportions, enamel preservation, and long-term oral health.</p>
              <div className="spacer-single"></div>
              <div className="spacer-half"></div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-sm-6">
              <div className="hover">
                <div className="bg-white h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-2.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h3 className="h4">Porcelain Veneers</h3>
                    <p>Ultra-thin lentes cerámicos crafted for natural translucency and harmony.</p>
                    <Link className="btn-plus" href="/services/cosmetic-dentistry">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="hover">
                <div className="bg-white h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-4.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h3 className="h4">Oral Rehabilitation</h3>
                    <p>Comprehensive functional and aesthetic restoration for lasting comfort.</p>
                    <Link className="btn-plus" href="/services/restorative-dentistry">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="hover">
                <div className="bg-white h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-1.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h3 className="h4">E.max &amp; Zirconia Lab</h3>
                    <p>Custom translucent ceramics crafted in-house by Porcelainveneers LAB S.A.S.</p>
                    <Link className="btn-plus" href="/materials">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="hover">
                <div className="bg-white h-100 p-40 rounded-1">
                  <img src="/images/icons/tooth-3.png" className="w-70px mb-3 wow scaleIn" alt="" />
                  <div className="relative mt-4 wow fadeInUp">
                    <h3 className="h4">Orthodontics &amp; Alignment</h3>
                    <p>Discreet alignment solutions designed to prepare balanced smile foundations.</p>
                    <Link className="btn-plus" href="/services/orthodontics">
                      <i className="fa fa-plus"></i>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12 mt-5 text-center">
              <Link className="btn-main fx-slide" href="/services"><span>View All Services</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row gy-4 gx-5 align-items-center">
            <div className="col-lg-6">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">Why Patients Choose Dr. Jeinner Guerra</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Artistry, Technology &amp; Bilingual Patient Care</h2>
              <p className="wow fadeInUp" data-wow-delay=".4s">From virtual smile previews before your flight to master ceramist artistry in our studio, every detail is engineered for natural aesthetics and predictable comfort.</p>

              <div className="border-bottom mb-4"></div>

              <div className="row g-4">
                <div className="col-sm-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h3 className="h5">Academy Educator</h3>
                      <p className="mb-0">International veneer instructor training cosmetic dentists worldwide.</p>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h3 className="h5">Digital Smile Design</h3>
                      <p className="mb-0">3D scanning and mock-up previews so you see your new smile first.</p>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h3 className="h5">Minimal-Prep Philosophy</h3>
                      <p className="mb-0">Preserving healthy natural tooth structure with ultra-thin ceramics.</p>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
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
                    <img src="/images/editorial/veneers-craft.jpg" width={760} height={428} decoding="async" className="w-100 wow scaleIn" style={{ aspectRatio: '4 / 3', height: 'auto', objectFit: 'cover' }} alt="Porcelain Veneers and Shade Guide" />
                  </div>
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/editorial/digital-smile-3d.jpg" width={760} height={428} decoding="async" className="w-100 wow scaleIn" style={{ aspectRatio: '4 / 3', height: 'auto', objectFit: 'cover' }} alt="3D Digital Smile Design Studio" />
                  </div>
                </div>

                <div className="col-6">
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/editorial/smile-lifestyle.jpg" width={760} height={428} decoding="async" className="w-100 wow scaleIn" style={{ aspectRatio: '4 / 5', height: 'auto', objectFit: 'cover', objectPosition: 'center top' }} alt="Natural Confident Smile Design Result" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-color-op-1">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="subtitle wow fadeInUp mb-3">Step-by-Step Clinical Process</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">How Your Smile Transformation Works</h2>
              <p className="wow fadeInUp">Every porcelain veneer, Digital Smile Design, and oral rehabilitation plan follows a structured, conservative protocol designed for predictable aesthetics and long-term enamel health.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="bg-white h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">01</div>
                <h3 className="h4">Virtual Review &amp; 3D Scan</h3>
                <p className="mb-3">Start from the USA or locally with smile photo screening, diagnostic X-rays, and micron-accurate 3D intraoral scanning.</p>
                <Link className="btn-plus" href="/booking">
                  <i className="fa fa-plus"></i>
                  <span>Book screening</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="bg-white h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">02</div>
                <h3 className="h4">Digital Smile Mock-Up</h3>
                <p className="mb-3">Preview your custom tooth proportions and shade in-mouth before final ceramic work begins—requesting any adjustments upfront.</p>
                <Link className="btn-plus" href="/services/cosmetic-dentistry">
                  <i className="fa fa-plus"></i>
                  <span>How DSD works</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="bg-white h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">03</div>
                <h3 className="h4">Ceramic Veneer Artistry</h3>
                <p className="mb-3">Ultra-thin porcelain lentes cerámicos (0.2–0.5 mm) are hand-layered for natural incisal translucency and stain resistance.</p>
                <Link className="btn-plus" href="/services/cosmetic-dentistry">
                  <i className="fa fa-plus"></i>
                  <span>Explore veneers</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="bg-white h-100 p-4 rounded-1">
                <div className="fs-32 fw-bold id-color mb-2">04</div>
                <h3 className="h4">Bite Balance &amp; Aftercare</h3>
                <p className="mb-3">Precision occlusal equilibration, custom protective nightguards, and complete records for routine care back home.</p>
                <Link className="btn-plus" href="/services/preventive-dentistry">
                  <i className="fa fa-plus"></i>
                  <span>Care guide</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="subtitle id-color wow fadeInUp mb-3">Clinic Spotlight &amp; Reviews</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Explore Smile Treatments &amp; Reviews</h2>
              <p className="col-lg-10 mx-auto mb-0 wow fadeInUp">Discover bespoke porcelain veneer craftsmanship, our dedicated ceramic laboratory, and honest dentist-reviewed oral health supplements.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="bg-light rounded-1 overflow-hidden h-100 d-flex flex-column">
                <Link href="/reviews/prodentim-reviews">
                  <span className="visually-hidden">ProDentim Dentist Review</span>
                  <img
                    src="/images/reviews/prodentim/prodentim-og.jpg"
                    width={760}
                    height={428}
                    decoding="async"
                    className="w-100"
                    style={{ height: '210px', objectFit: 'cover' }}
                    alt="ProDentim oral probiotic supplement evaluated by Dr. Jeinner Guerra"
                  />
                </Link>
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="fs-14 id-color mb-2">Oral Probiotics · Dentist Review</div>
                  <Link href="/reviews/prodentim-reviews">
                    <h3 className="h4 mb-2">ProDentim Review: Ingredients, Evidence &amp; Price</h3>
                  </Link>
                  <p className="mb-3 op-8">In-depth clinical evaluation of ProDentim 3.5B CFU oral probiotics, veneer safety, side effects, and official bundle pricing.</p>
                  <div className="mt-auto">
                    <Link className="btn-plus" href="/reviews/prodentim-reviews">
                      <i className="fa fa-plus"></i>
                      <span>Read review</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="bg-light rounded-1 overflow-hidden h-100 d-flex flex-column">
                <Link href="/materials">
                  <span className="visually-hidden">In-House Ceramic Lab and Materials</span>
                  <img
                    src="/images/editorial/veneers-craft.jpg"
                    width={760}
                    height={428}
                    decoding="async"
                    className="w-100"
                    style={{ height: '210px', objectFit: 'cover' }}
                    alt="Porcelainveneers LAB S.A.S. ceramic shade matching and E.max layering"
                  />
                </Link>
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="fs-14 id-color mb-2">Ceramic Materials · In-House Lab</div>
                  <Link href="/materials">
                    <h3 className="h4 mb-2">E.max &amp; Zirconia Ceramic Craftsmanship</h3>
                  </Link>
                  <p className="mb-3 op-8">Explore how Porcelainveneers LAB S.A.S. hand-layers minimal-prep E.max veneers and high-strength zirconia restorations.</p>
                  <div className="mt-auto">
                    <Link className="btn-plus" href="/materials">
                      <i className="fa fa-plus"></i>
                      <span>Explore materials</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="bg-light rounded-1 overflow-hidden h-100 d-flex flex-column">
                <Link href="/gallery">
                  <span className="visually-hidden">Smile Gallery Results</span>
                  <img
                    src="/images/editorial/smile-lifestyle.jpg"
                    width={760}
                    height={428}
                    decoding="async"
                    className="w-100"
                    style={{ height: '210px', objectFit: 'cover' }}
                    alt="Natural smile transformation and veneer artistry at Dr. Jeinner Guerra clinic"
                  />
                </Link>
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="fs-14 id-color mb-2">Patient Results · Bilingual Care</div>
                  <Link href="/gallery">
                    <h3 className="h4 mb-2">Smile Transformation Gallery &amp; Cases</h3>
                  </Link>
                  <p className="mb-3 op-8">View natural porcelain veneer symmetry, conservative enamel preparation, and clinic diagnostics in Barranquilla.</p>
                  <div className="mt-auto">
                    <Link className="btn-plus" href="/gallery">
                      <i className="fa fa-plus"></i>
                      <span>View gallery</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-color text-light pt-40 pb-40">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-8">
              <h2 className="mb-0 fs-32">Ready to plan your porcelain veneers or smile consultation?</h2>
            </div>
            <div className="col-md-4 d-flex flex-wrap gap-2 justify-content-md-end">
              <Link className="btn-main btn-line fx-slide" href="/reviews"><span>Dental Reviews</span></Link>
              <Link className="btn-main btn-line fx-slide" href="/booking"><span>Book Consultation</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
