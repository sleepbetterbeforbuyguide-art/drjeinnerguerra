import Link from 'next/link';

export default function About() {
  return (
    <>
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
          <div className="row">
            <div className="col-lg-6 offset-lg-3 text-center">
              <div className="subtitle wow fadeInUp mb-3">Meet Our Dental Team</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Committed to Your Smile</h2>
              <p className="wow fadeInUp">Our experienced dental team is here to make every visit positive and personalized. With gentle hands and caring hearts.</p>
              <div className="spacer-single"></div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-3">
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

            <div className="col-lg-3">
              <div className="relative rounded-1 overflow-hidden">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src="/images/team/2.webp" className="w-100 wow scaleIn" alt="Oral Rehabilitation Unit" />
                </div>

                <div className="abs w-100 start-0 bottom-0 z-3">
                  <div className="p-2 rounded-10 m-3 text-center bg-white wow fadeInDown">
                    <h4 className="mb-0">Rehabilitation Unit</h4>
                    <p className="mb-2">Prosthodontics &amp; Implants</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="relative rounded-1 overflow-hidden">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src="/images/team/3.webp" className="w-100 wow scaleIn" alt="Digital Smile Lab" />
                </div>

                <div className="abs w-100 start-0 bottom-0 z-3">
                  <div className="p-2 rounded-10 m-3 text-center bg-white wow fadeInDown">
                    <h4 className="mb-0">Digital Smile Lab</h4>
                    <p className="mb-2">Master Ceramists &amp; 3D CAD</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="relative rounded-1 overflow-hidden">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src="/images/team/4.webp" className="w-100 wow scaleIn" alt="Patient Concierge" />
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
          <div className="row gy-4 gx-5 align-items-center">
            <div className="col-lg-6">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">Why Choose Our Dental Care</div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Exceptional Service With a Personal Touch</h2>
              <p className="wow fadeInUp" data-wow-delay=".4s">Choosing the right dental provider matters. We combine expert care, advanced technology, and a warm atmosphere to ensure every visit is comfortable, efficient, and tailored to your unique needs.</p>

              <div className="border-bottom mb-4"></div>

              <div className="row g-4">
                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h5>Experienced Dental</h5>
                      <p className="mb-0">Skilled care backed by years of trusted dental experience.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h5>Advanced Technology</h5>
                      <p className="mb-0">Modern tools ensure accurate and efficient treatments.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h5>Personalized Treatment</h5>
                      <p className="mb-0">Custom care plans made to fit your smile and lifestyle.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="h-100">
                    <div className="relative wow fadeInUp">
                      <h5>Family-Friendly</h5>
                      <p className="mb-0">Welcoming space for kids, teens, adults, and seniors.</p>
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
