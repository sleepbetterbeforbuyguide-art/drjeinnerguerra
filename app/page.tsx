import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import { blogPosts } from '@/lib/blogPosts';

export default function Home() {
  return (
    <>
      <section id="section-intro" className="text-light no-top no-bottom relative overflow-hidden">
        <div className="relative">
          <div className="abs abs-centered w-100 z-2">
            <div className="container">
              <div className="row g-4 align-items-center justify-content-between">
                <div className="col-lg-6">
                  <div className="spacer-single sm-hide"></div>
                  <div className="subtitle">Dr. Jeinner Guerra · {siteConfig.languages}</div>
                  <h1>Crafting Natural Smiles With Porcelain Veneers &amp; Digital Smile Design</h1>
                  <Link className="btn-main btn-line fx-slide" href="/booking"><span>Book Consultation</span></Link>
                </div>

                <div className="d-lg-flex align-items-center">
                  <div className="me-3">Patient Satisfaction</div>
                  <div className="de-flex justify-content-start align-items-center">
                    <div className="me-3">5.0</div>
                    <div className="d-flex fs-14 d-rating me-3">
                      <i className="fa fa-solid fa-star m-1"></i>
                      <i className="fa fa-solid fa-star m-1"></i>
                      <i className="fa fa-solid fa-star m-1"></i>
                      <i className="fa fa-solid fa-star m-1"></i>
                      <i className="fa fa-solid fa-star m-1"></i>
                    </div>
                  </div>
                  <div className="me-3">Trusted by USA &amp; International Patients</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mh-800">
            <div className="swiper wow scaleIn">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="swiper-inner" style={{ backgroundImage: 'url(/images/slider/1.jpg)', backgroundPosition: 'center', backgroundSize: 'cover', backgroundRepeat: 'no-repeat' }}>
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
              <div className="d-flex justify-content-center">
                <i className="fs-60 id-color icon_phone"></i>
                <div className="ms-3">
                  <h4 className="mb-0">Patient Concierge &amp; WhatsApp</h4>
                  <p>Call: {siteConfig.phone}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex justify-content-center">
                <i className="fs-60 id-color icon_clock"></i>
                <div className="ms-3">
                  <h4 className="mb-0">Consultation Hours</h4>
                  <p>{siteConfig.hours}</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-sm-30">
              <div className="d-flex justify-content-center">
                <i className="fs-60 id-color icon_mail"></i>
                <div className="ms-3">
                  <h4 className="mb-0">Email Us</h4>
                  <p>{siteConfig.email}</p>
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
                        <img src="/images/misc/p1.webp" className="w-100 wow scaleIn" alt="Dental Consultation at Dr. Jeinner Guerra Studio" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="row g-4">
                    <div className="spacer-single sm-hide"></div>
                    <div className="col-lg-12">
                      <div className=" rounded-1 overflow-hidden wow zoomIn" data-wow-delay=".3s">
                        <img src="/images/misc/p2.webp" className="w-100 wow scaleIn" alt="Comfortable Patient Care" data-wow-delay=".3s" />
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
                    <h4>Porcelain Veneers</h4>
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
                    <h4>Oral Rehabilitation</h4>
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
                    <h4>General &amp; Laser Care</h4>
                    <p>Diagnostic precision, cleanings, and enamel-safe whitening treatments.</p>
                    <Link className="btn-plus" href="/services/general-dentistry">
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
                    <h4>Orthodontics &amp; Alignment</h4>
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

      <section className="bg-dark text-light pt-60 pb-60">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3 col-sm-6 text-center">
              <div className="de_count wow fadeInRight" data-wow-delay=".0s">
                <h3 className="fs-40 mb-0"><span className="timer" data-to="8500" data-speed="3000">0</span>+</h3>
                Smiles Transformed
              </div>
            </div>
            <div className="col-md-3 col-sm-6 text-center">
              <div className="de_count wow fadeInRight" data-wow-delay=".2s">
                <h3 className="fs-40 mb-0"><span className="timer" data-to="4000" data-speed="3500">0</span>+</h3>
                Ceramic Veneer Cases
              </div>
            </div>
            <div className="col-md-3 col-sm-6 text-center">
              <div className="de_count wow fadeInRight" data-wow-delay=".4s">
                <h3 className="fs-40 mb-0"><span className="timer" data-to="1200" data-speed="3000">0</span>+</h3>
                International Patients
              </div>
            </div>
            <div className="col-md-3 col-sm-6 text-center">
              <div className="de_count wow fadeInRight" data-wow-delay=".6s">
                <h3 className="fs-40 mb-0"><span className="timer" data-to="12" data-speed="3000">0</span>+</h3>
                Years of Clinical Excellence
              </div>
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
                      <h5>Academy Educator</h5>
                      <p className="mb-0">International veneer instructor training cosmetic dentists worldwide.</p>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h5>Digital Smile Design</h5>
                      <p className="mb-0">3D scanning and mock-up previews so you see your new smile first.</p>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h5>Minimal-Prep Philosophy</h5>
                      <p className="mb-0">Preserving healthy natural tooth structure with ultra-thin ceramics.</p>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h5>USA &amp; Global Concierge</h5>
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

      <section className="bg-color-op-1">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 offset-lg-3 text-center">
              <div className="subtitle wow fadeInUp mb-3">Specialist Leadership</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Dr. Jeinner Guerra &amp; Clinical Team</h2>
              <p className="wow fadeInUp">A multidisciplinary aesthetic dentistry team dedicated to precision, comfort, and bespoke smile transformations.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="relative rounded-1 overflow-hidden">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src="/images/doctor/dr-jeinner-guerra.jpg" className="w-100 wow scaleIn" alt="Dr. Jeinner Guerra" />
                </div>
                <div className="abs w-100 start-0 bottom-0 z-3">
                  <div className="p-2 rounded-10 m-3 text-center bg-white wow fadeInDown">
                    <h4 className="mb-0">Dr. Jeinner Guerra</h4>
                    <p className="mb-2">Founder · Veneers &amp; Smile Design</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="relative rounded-1 overflow-hidden">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src="/images/team/2.webp" className="w-100 wow scaleIn" alt="Oral Rehabilitation Team" />
                </div>
                <div className="abs w-100 start-0 bottom-0 z-3">
                  <div className="p-2 rounded-10 m-3 text-center bg-white wow fadeInDown">
                    <h4 className="mb-0">Rehabilitation Unit</h4>
                    <p className="mb-2">Prosthodontics &amp; Implants</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="relative rounded-1 overflow-hidden">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src="/images/team/3.webp" className="w-100 wow scaleIn" alt="Digital Smile Design Studio" />
                </div>
                <div className="abs w-100 start-0 bottom-0 z-3">
                  <div className="p-2 rounded-10 m-3 text-center bg-white wow fadeInDown">
                    <h4 className="mb-0">Digital Smile Lab</h4>
                    <p className="mb-2">Master Ceramists &amp; 3D CAD</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="relative rounded-1 overflow-hidden">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src="/images/team/4.webp" className="w-100 wow scaleIn" alt="International Patient Concierge" />
                </div>
                <div className="abs w-100 start-0 bottom-0 z-3">
                  <div className="p-2 rounded-10 m-3 text-center bg-white wow fadeInDown">
                    <h4 className="mb-0">Patient Concierge</h4>
                    <p className="mb-2">Bilingual Care (EN / ES)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">Everything You Need to Know</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Frequently Asked Questions</h2>
            </div>

            <div className="col-lg-7">
              <div className="accordion s2 wow fadeInUp">
                <div className="accordion-section">
                  <div className="accordion-section-title" data-tab="#accordion-a1">
                    How do porcelain veneers (lentes cerámicos) work?
                  </div>
                  <div className="accordion-section-content" id="accordion-a1">Ultra-thin custom ceramic shells are bonded to the front surface of your teeth using minimally invasive techniques to refine color, shape, symmetry, and proportion while preserving natural enamel.
                  </div>
                  <div className="accordion-section-title" data-tab="#accordion-a2">
                    Can I start my consultation from the USA before traveling?
                  </div>
                  <div className="accordion-section-content" id="accordion-a2">
                    Yes. Our bilingual concierge coordinates virtual photo and X-ray evaluations so Dr. Jeinner Guerra can design a preliminary treatment plan and timeline before your visit.
                  </div>
                  <div className="accordion-section-title" data-tab="#accordion-a3">
                    How long does a Digital Smile Design transformation take?
                  </div>
                  <div className="accordion-section-content" id="accordion-a3">
                    Most porcelain veneer and smile design cases are completed within 5 to 7 business days once diagnostic records and 3D smile mock-ups are approved.
                  </div>
                  <div className="accordion-section-title" data-tab="#accordion-a4">
                    Do you speak both English and Spanish?
                  </div>
                  <div className="accordion-section-content" id="accordion-a4">
                    Yes—Dr. Jeinner Guerra and our patient concierge team communicate fluently in both English and Español throughout your evaluation, treatment, and follow-up.
                  </div>
                  <div className="accordion-section-title" data-tab="#accordion-a5">
                    Is teeth whitening safe before or alongside veneers?
                  </div>
                  <div className="accordion-section-content" id="accordion-a5">
                    Yes. We evaluate enamel health first and use clinician-supervised whitening protocols to establish a bright, balanced shade prior to shade-matching restorations.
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
            <div className="col-lg-6 offset-lg-3 text-center">
              <div className="subtitle wow fadeInUp mb-3">Patient Experiences</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Trusted by USA &amp; International Patients</h2>
              <p className="wow fadeInUp">Discover how Digital Smile Design, minimal-prep porcelain veneers, and bilingual patient coordination deliver natural, lasting confidence.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="owl-carousel owl-theme wow fadeInUp four-cols-center-dots text-center">
              <div className="item">
                <div className="gradient-white-top p-40 py-4 rounded-1">
                  <blockquote>
                    <i className="fs-32 icofont-quote-left absolute start-0 mt-2 p-0 id-color"></i>
                    <div className="de_testi_by">
                      <img className="circle" alt="Camila R." src="/images/testimonial/1.webp" /> <div>Camila R.<span>Porcelain Veneers</span></div>
                    </div>
                    <p className="mt-4 mb-0 text-dark op-6">&quot;Seeing the 3D Digital Smile Design mock-up before touching my teeth gave me complete peace of mind. The final ceramic veneers look completely natural.&quot;
                    </p>
                  </blockquote>
                </div>
              </div>
              <div className="item">
                <div className="gradient-white-top p-40 py-4 rounded-1">
                  <blockquote>
                    <i className="fs-32 icofont-quote-left absolute start-0 mt-2 p-0 id-color"></i>
                    <div className="de_testi_by">
                      <img className="circle" alt="Daniel M." src="/images/testimonial/2.webp" /> <div>Daniel M.<span>USA Patient · Miami</span></div>
                    </div>
                    <p className="mt-4 mb-0 text-dark op-6">&quot;Flying in from the US, the bilingual concierge planned my virtual pre-evaluation and 6-day clinic schedule smoothly from day one.&quot;</p>
                  </blockquote>
                </div>
              </div>
              <div className="item">
                <div className="gradient-white-top p-40 py-4 rounded-1">
                  <blockquote>
                    <i className="fs-32 icofont-quote-left absolute start-0 mt-2 p-0 id-color"></i>
                    <div className="de_testi_by">
                      <img className="circle" alt="Sofia G." src="/images/testimonial/3.webp" /> <div>Sofia G.<span>Lentes Cerámicos</span></div>
                    </div>
                    <p className="mt-4 mb-0 text-dark op-6">&quot;Dr. Jeinner Guerra preserved my natural tooth structure and matched subtle edge translucency—my smile looks bright yet believable.&quot;</p>
                  </blockquote>
                </div>
              </div>
               <div className="item">
                <div className="gradient-white-top p-40 py-4 rounded-1">
                  <blockquote>
                    <i className="fs-32 icofont-quote-left absolute start-0 mt-2 p-0 id-color"></i>
                    <div className="de_testi_by">
                      <img className="circle" alt="Carlos V." src="/images/testimonial/4.webp" /> <div>Carlos V.<span>Oral Rehabilitation</span></div>
                    </div>
                    <p className="mt-4 mb-0 text-dark op-6">&quot;Dr. Guerra restored my worn bite balance before placing veneers. Chewing feels effortless and I leave with complete care records.&quot;</p>
                  </blockquote>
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
              <div className="subtitle id-color wow fadeInUp mb-3">Patient Education</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Veneer &amp; Smile Design Guides</h2>
              <p className="col-lg-9 offset-lg-2 mb-0 wow fadeInUp">Honest, research-backed guides written to help USA and international patients compare treatments, plan timelines, and care for porcelain veneers.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
          <div className="row g-4">
            {blogPosts.slice(0, 3).map((post) => (
              <div key={post.slug} className="col-lg-4 col-md-6">
                <div className="bg-light rounded-1 overflow-hidden h-100 d-flex flex-column">
                  <Link href={`/blog/${post.slug}`}>
                    <img
                      src={post.image}
                      className="w-100"
                      style={{ height: '210px', objectFit: 'cover' }}
                      alt={post.title}
                    />
                  </Link>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="fs-14 id-color mb-2">{post.category} · {post.readTime}</div>
                    <Link href={`/blog/${post.slug}`}>
                      <h4 className="mb-2">{post.title}</h4>
                    </Link>
                    <p className="mb-3 op-8">{post.excerpt}</p>
                    <div className="mt-auto">
                      <Link className="btn-plus" href={`/blog/${post.slug}`}>
                        <i className="fa fa-plus"></i>
                        <span>Read guide</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-color text-light pt-40 pb-40">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-8">
              <h3 className="mb-0 fs-32">Ready to plan your porcelain veneers or smile consultation?</h3>
            </div>
            <div className="col-md-4 text-md-end">
              <Link className="btn-main btn-line fx-slide me-2" href="/blog"><span>Read Guides</span></Link>
              <Link className="btn-main btn-line fx-slide" href="/booking"><span>Book Consultation</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
