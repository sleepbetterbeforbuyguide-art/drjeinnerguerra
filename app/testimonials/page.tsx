import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Patient Experiences & Reviews',
  description:
    'Read patient experiences with Dr. Jeinner Guerra covering ultra-thin porcelain veneers, Digital Smile Design previews, oral rehabilitation, and bilingual USA patient care.',
};

const patientStories = [
  {
    name: 'Camila R.',
    treatment: 'Porcelain Veneers (Lentes Cerámicos)',
    rating: 5,
    avatar: '/images/testimonial/1.webp',
    quote:
      'Dr. Jeinner Guerra took time to explain every step of the Digital Smile Design mock-up. Seeing the 3D preview before touching my teeth gave me complete peace of mind, and the final ceramic texture looks completely natural.',
  },
  {
    name: 'Daniel M.',
    treatment: 'USA Patient · Smile Makeover',
    rating: 5,
    avatar: '/images/testimonial/2.webp',
    quote:
      'Flying in from Miami, the bilingual concierge organized my virtual pre-evaluation and 6-day clinic schedule seamlessly. Communication in English was clear from day one through my final bite check.',
  },
  {
    name: 'Sofia G.',
    treatment: 'Minimal-Prep Ceramic Veneers',
    rating: 5,
    avatar: '/images/testimonial/3.webp',
    quote:
      'I wanted a brighter smile without an artificial white look. Dr. Guerra preserved my natural tooth structure and matched the subtle translucency at the edges—nobody can tell I have veneers.',
  },
  {
    name: 'Carlos V.',
    treatment: 'Oral Rehabilitation & Bite Care',
    rating: 5,
    avatar: '/images/testimonial/4.webp',
    quote:
      'Years of grinding had worn down my front teeth. Instead of rushing into veneers, Dr. Guerra balanced my bite first and crafted ceramic restorations that feel comfortable when chewing.',
  },
  {
    name: 'Valeria P.',
    treatment: 'Digital Smile Design & Whitening',
    rating: 5,
    avatar: '/images/testimonial/5.webp',
    quote:
      'The attention to facial proportion and gum symmetry was unlike any clinic I had visited before. My smile feels balanced, healthy, and effortless in photos.',
  },
  {
    name: 'Andres L.',
    treatment: 'International Patient · Veneers',
    rating: 5,
    avatar: '/images/testimonial/6.webp',
    quote:
      'From X-ray diagnostics to final rubber-dam bonding and my custom nightguard, every protocol felt thorough and unhurried. Leaving with full clinical records made follow-up at home easy.',
  },
];

export default function Testimonials() {
  return (
    <>
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">Patient Stories</div>
              <h1 className="wow fadeInUp">Patient Experiences</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Testimonials</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 justify-content-center wow fadeInUp">
            {patientStories.map((story) => (
              <div key={story.name} className="col-lg-4 col-md-6">
                <div className="p-40 bg-light rounded-1 h-100 d-flex flex-column">
                  <div className="de-rating-ext mb-3">
                    <span className="d-stars">
                      {Array.from({ length: story.rating }).map((_, i) => (
                        <i key={i} className="fa fa-star"></i>
                      ))}
                    </span>
                  </div>
                  <p className="mb-4 flex-grow-1">&ldquo;{story.quote}&rdquo;</p>
                  <div className="relative">
                    <img className="circle absolute w-40px" alt={story.name} src={story.avatar} />
                    <div className="ms-60px">
                      <h4 className="mb-0 fs-16 lh-1">{story.name}</h4>
                      <span className="fs-14">{story.treatment}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link href="/gallery" className="btn-main me-3"><span>View Clinical Smile Gallery</span></Link>
            <Link href="/booking" className="btn-main btn-line"><span>Book Consultation</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
