'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { DentalReview } from '@/lib/reviews';

const categories = ['All', 'Oral Probiotics', 'Gum & Enamel Care', 'Whitening Support'] as const;

const cardMeta: Record<string, { badge: string; blurb: string }> = {
  'prodentim-reviews': {
    badge: 'ORAL PROBIOTIC SUPPLEMENT',
    blurb:
      'A clear, clinician-reviewed guide to ProDentim’s 3.5 billion CFU mouth-dissolving soft tablets—covering key probiotic strains, porcelain veneer safety, daily routine timing, $49–$79 package pricing, and 60-day refund terms.',
  },
  'dentabiome-reviews': {
    badge: 'ORAL POSTBIOTIC CHEWABLE',
    blurb:
      'A user-first breakdown of DentaBiome’s Berry Frost oral postbiotic chewables—examining heat-treated Lactobacillus compounds, xylitol, biofilm enzymes, veneer comfort, $49–$79 official pricing, and 60-day guarantee rules.',
  },
  'provadent-reviews': {
    badge: 'XYLITOL & PROBIOTIC COMPLEX',
    blurb:
      'An evidence-based dental guide to ProvaDent’s 7 billion CFU twice-daily chewable tablets—covering 900 mg organic xylitol, BioFresh enzymes, enamel and crown compatibility, $49–$69 pricing, and 60-day refund coverage.',
  },
};

export default function ReviewsHubClient({ reviews }: { reviews: DentalReview[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? reviews
      : reviews.filter((r) => r.category === selectedCategory);

  return (
    <>
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={active ? 'btn-main' : 'btn-main btn-line'}
              style={{ padding: '10px 18px', fontSize: '14px' }}
            >
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-light p-40 rounded-1 text-center border">
          <h3 className="h4 mb-2">New Dental Reviews Coming Soon</h3>
          <p className="mb-3 text-muted">
            Our clinical team publishes new oral-care product evaluations only after reviewing full ingredient labels, veneer safety, and PubMed literature.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="btn-main"
          >
            <span>View Published Reviews</span>
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {filtered.map((review) => {
            const custom = cardMeta[review.slug];
            const badgeText = custom?.badge || review.category.toUpperCase();
            const cardBlurb = custom?.blurb || review.verdictTitle;

            return (
              <div key={review.slug} className="col-lg-4 col-md-6">
                <article className="review-hub-card bg-white rounded-1 border h-100 d-flex flex-column">
                  <Link
                    href={`/reviews/${review.slug}`}
                    className="d-block bg-white px-4 pt-4 pb-5 border-bottom text-center"
                    aria-label={`${review.productName} Dentist Review`}
                  >
                    <span className="visually-hidden">{review.productName} Dentist Review</span>
                    <img
                      src={review.image}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="w-100"
                      style={{ height: '215px', objectFit: 'contain' }}
                      alt={review.imageAlt}
                    />
                  </Link>

                  <div className="px-4" style={{ marginTop: '-16px', position: 'relative', zIndex: 2 }}>
                    <span className="review-category-ribbon">{badgeText}</span>
                  </div>

                  <div className="p-4 pt-3 d-flex flex-column flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center gap-2 mb-3 fs-14">
                      <span className="fw-600" style={{ color: '#4a7cd2' }}>
                        <i className="fa-regular fa-user me-2" aria-hidden="true"></i>
                        By Dr. Jeinner Guerra
                      </span>
                      <span className="fw-bold text-dark d-inline-flex align-items-center">
                        <i className="fa-solid fa-star me-1" style={{ color: '#f59e0b' }} aria-hidden="true"></i>
                        {review.overallScore.toFixed(1)} / 5
                      </span>
                    </div>

                    <h3 className="h4 mb-3">
                      <Link href={`/reviews/${review.slug}`} className="text-dark">
                        {review.productName}
                      </Link>
                    </h3>

                    <p className="fs-15 mb-4 flex-grow-1" style={{ color: '#475569', lineHeight: '1.65' }}>
                      {cardBlurb}
                    </p>

                    <div className="mt-auto pt-1">
                      <Link className="review-read-link" href={`/reviews/${review.slug}`}>
                        <span>Read Full Review</span>
                        <i className="fa-solid fa-angle-right ms-2" aria-hidden="true"></i>
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
