import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Patient FAQ — Porcelain Veneers, Smile Design & USA Travel',
  description:
    'Answers from Dr. Jeinner Guerra’s team on porcelain veneers (lentes cerámicos), Digital Smile Design, 5–7 day USA patient timelines, enamel care, and nightguards.',
  path: '/faq',
  keywords: [
    'lentes ceramicos FAQ',
    'porcelain veneers travel timeline Colombia',
    'minimal prep veneers questions',
    'E.max veneers nightguard aftercare',
  ],
});

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are lentes cerámicos (ultra-thin porcelain veneers)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lentes cerámicos are custom ultra-thin porcelain shells (typically 0.2–0.5 mm) bonded to the front surface of teeth to refine shade, symmetry, spacing, and proportion while preserving healthy enamel.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do porcelain veneers require aggressive tooth shaving?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Dr. Jeinner Guerra follows a minimal-prep philosophy whenever tooth position allows—only smoothing sharp angles or creating minimal clearance where needed so natural enamel remains strong.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I preview my smile before permanent veneers are made?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Using Digital Smile Design (DSD) and 3D intraoral scanning, we transfer a temporary in-mouth mock-up over your teeth so you can see shape, length, and facial harmony before final ceramic fabrication.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between porcelain veneers and composite resin?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Glazed porcelain resists coffee, wine, and tea stains for 10–15+ years and reflects light like natural enamel, while composite resin is more porous and generally requires polishing or resurfacing every few years.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you avoid an artificial blocky white look?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Master ceramists at Porcelainveneers LAB S.A.S. hand-layer subtle surface micro-texture, natural mamelon translucency, and balanced incisal edges tailored to your lip dynamics and facial proportions.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I start my consultation from the USA before booking flights?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. You can submit clear smile photos and recent dental X-rays online so Dr. Jeinner Guerra’s team can provide a preliminary assessment, estimated timeline, and preparation checklist before you travel.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many days should I stay for a porcelain veneer smile makeover?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most porcelain veneer and Digital Smile Design cases take 5 to 7 business days from initial diagnostics and mock-up approval through final ceramic bonding and bite verification.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do Dr. Jeinner Guerra and the team speak English?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes—our clinical and patient concierge team provides full bilingual care in both English and Español from your first message through post-treatment follow-up.',
      },
    },
    {
      '@type': 'Question',
      name: 'When is oral rehabilitation needed instead of cosmetic veneers alone?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'If teeth are heavily worn, cracked, missing, or suffering from bite collapse, restoring posterior support and vertical bite balance through oral rehabilitation ensures cosmetic work lasts safely.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I get porcelain veneers if I grind my teeth at night (bruxism)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, provided bite forces are balanced during treatment planning and you wear a custom protective occlusal nightguard every night during sleep.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I drink coffee, tea, or red wine with porcelain veneers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Glazed dental ceramic is stain-resistant. Simply rinse with water afterward and maintain daily flossing and 6-month professional cleanings.',
      },
    },
    {
      '@type': 'Question',
      name: 'What toothpaste should I use on ceramic veneers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Choose a non-abrasive fluoride gel or standard gentle toothpaste—avoid charcoal powders, coarse baking soda, or harsh whitening pastes.',
      },
    },
  ],
};

export default function FAQ() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ])}
      />
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="subtitle mb-2">Clarity Before Your Visit</div>
              <h1 className="wow fadeInUp">Frequently Asked Questions</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">FAQ</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row g-4 gx-5 justify-content-center wow fadeInUp">
            <div className="col-lg-12">
              <div className="de-tab plain">
                <ul className="d-tab-nav mb-4 border-bottom pb-4 d-flex justify-content-between flex-wrap gap-2">
                  <li className="active-tab">Porcelain Veneers</li>
                  <li>USA &amp; Travel Guide</li>
                  <li>Oral Rehabilitation</li>
                  <li>Aftercare &amp; Booking</li>
                </ul>
                <ul className="d-tab-content text-start py-4">
                  <li>
                    <div className="accordion-section">
                      <div className="accordion-section-title" data-tab="#accordion-a1">
                        What are lentes cerámicos (ultra-thin porcelain veneers)?
                      </div>
                      <div className="accordion-section-content" id="accordion-a1">
                        Lentes cerámicos are custom ultra-thin porcelain shells (typically 0.2–0.5 mm) bonded to the front surface of teeth to refine shade, symmetry, spacing, and proportion while preserving healthy enamel.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-a2">
                        Do porcelain veneers require aggressive tooth shaving?
                      </div>
                      <div className="accordion-section-content" id="accordion-a2">
                        No. Dr. Jeinner Guerra follows a minimal-prep philosophy whenever tooth position allows—only smoothing sharp angles or creating minimal clearance where needed so your natural enamel remains strong.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-a3">
                        How can I preview my smile before permanent veneers are made?
                      </div>
                      <div className="accordion-section-content" id="accordion-a3">
                        Using Digital Smile Design (DSD) and 3D intraoral scanning, we transfer a temporary in-mouth mock-up over your teeth so you can see shape, length, and facial harmony before final ceramic fabrication.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-a4">
                        What is the difference between porcelain veneers and composite resin?
                      </div>
                      <div className="accordion-section-content" id="accordion-a4">
                        Glazed porcelain resists coffee, wine, and tea stains for 10–15+ years and reflects light like natural enamel, while composite resin is more porous and generally requires polishing or resurfacing every few years.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-a5">
                        How do you avoid an artificial "blocky" white look?
                      </div>
                      <div className="accordion-section-content" id="accordion-a5">
                        Our master ceramists hand-layer subtle surface micro-texture, natural mamelon translucency, and balanced incisal edges tailored to your lip dynamics and facial proportions.
                      </div>
                    </div>
                  </li>

                  <li>
                    <div className="accordion-section">
                      <div className="accordion-section-title" data-tab="#accordion-b1">
                        Can I start my consultation from the USA before booking flights?
                      </div>
                      <div className="accordion-section-content" id="accordion-b1">
                        Yes. You can submit clear smile photos and recent dental X-rays online so Dr. Jeinner Guerra&apos;s team can provide a preliminary assessment, estimated timeline, and preparation checklist before you travel.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-b2">
                        How many days should I stay for a porcelain veneer smile makeover?
                      </div>
                      <div className="accordion-section-content" id="accordion-b2">
                        Most porcelain veneer and Digital Smile Design cases take 5 to 7 business days from initial diagnostics and mock-up approval through final ceramic bonding and bite verification.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-b3">
                        Do Dr. Jeinner Guerra and the team speak English?
                      </div>
                      <div className="accordion-section-content" id="accordion-b3">
                        Yes—our clinical and patient concierge team provides full bilingual care in both English and Español from your first message through post-treatment follow-up.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-b4">
                        What if I need gum treatment, fillings, or a cleaning first?
                      </div>
                      <div className="accordion-section-content" id="accordion-b4">
                        Healthy gums and decay-free teeth always come first. Any periodontal care, laser gum contouring, or restorative foundation work is completed prior to bonding final ceramics.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-b5">
                        What records do I receive to share with my local US dentist?
                      </div>
                      <div className="accordion-section-content" id="accordion-b5">
                        You receive complete digital clinical records, material specifications, and maintenance guidelines so your local hygienist and dentist can support your routine cleanings smoothly.
                      </div>
                    </div>
                  </li>

                  <li>
                    <div className="accordion-section">
                      <div className="accordion-section-title" data-tab="#accordion-c1">
                        When is oral rehabilitation needed instead of cosmetic veneers alone?
                      </div>
                      <div className="accordion-section-content" id="accordion-c1">
                        If teeth are heavily worn, cracked, missing, or suffering from bite collapse, restoring posterior support and vertical bite balance through oral rehabilitation ensures cosmetic work lasts safely.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-c2">
                        Can I get porcelain veneers if I grind my teeth at night (bruxism)?
                      </div>
                      <div className="accordion-section-content" id="accordion-c2">
                        Yes, provided bite forces are balanced during treatment planning and you wear a custom protective occlusal nightguard every night during sleep.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-c3">
                        Are orthodontic aligners ever recommended before veneers?
                      </div>
                      <div className="accordion-section-content" id="accordion-c3">
                        When teeth are noticeably crowded or rotated, short-term orthodontic alignment moves them into better positions first—allowing far thinner, more conservative veneers afterward.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-c4">
                        What options exist for replacing missing back or front teeth?
                      </div>
                      <div className="accordion-section-content" id="accordion-c4">
                        We coordinate dental implants, zirconia crowns, and fixed bridges matched to adjacent ceramic aesthetics for seamless function.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-c5">
                        Is professional teeth whitening safe before matching veneers?
                      </div>
                      <div className="accordion-section-content" id="accordion-c5">
                        Yes. When supervised clinically after checking enamel and gum health, whitening brightens surrounding natural teeth so new veneers blend harmoniously.
                      </div>
                    </div>
                  </li>

                  <li>
                    <div className="accordion-section">
                      <div className="accordion-section-title" data-tab="#accordion-d1">
                        Is mild sensitivity normal after getting porcelain veneers?
                      </div>
                      <div className="accordion-section-content" id="accordion-d1">
                        Temporary mild sensitivity to cold drinks can occur for a few days to two weeks after bonding and typically resolves quickly with desensitizing fluoride toothpaste.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-d2">
                        Can I drink coffee, tea, or red wine with porcelain veneers?
                      </div>
                      <div className="accordion-section-content" id="accordion-d2">
                        Yes. Glazed dental ceramic is stain-resistant. Simply rinse with water afterward and maintain daily flossing and 6-month professional cleanings.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-d3">
                        What toothpaste should I use on ceramic veneers?
                      </div>
                      <div className="accordion-section-content" id="accordion-d3">
                        Choose a non-abrasive fluoride gel or standard gentle toothpaste—avoid charcoal powders, coarse baking soda, or harsh whitening pastes.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-d4">
                        How often do I need check-ups after treatment?
                      </div>
                      <div className="accordion-section-content" id="accordion-d4">
                        Every 6 months with your local dentist or our clinic for non-abrasive polishing, gum checks, and nightguard inspection.
                      </div>
                      <div className="accordion-section-title" data-tab="#accordion-d5">
                        How do I schedule a consultation with Dr. Jeinner Guerra?
                      </div>
                      <div className="accordion-section-content" id="accordion-d5">
                        Use our online Booking page, send an email to contact@drjeinnerguerra.com, or message our bilingual concierge directly on WhatsApp.
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
