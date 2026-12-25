'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { DentalReview } from '@/lib/reviews';

const categories = ['All', 'Oral Probiotics', 'Gum & Enamel Care', 'Whitening Support'] as const;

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
        <div className="bg-light p-40 rounded-1 text-center">
          <h4 className="mb-2">New Dental Reviews Coming Soon</h4>
          <p className="mb-3">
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
          {filtered.map((review) => (
            <div key={review.slug} className="col-lg-4 col-md-6">
              <div className="bg-light rounded-1 overflow-hidden h-100 d-flex flex-column border">
                <Link href={`/reviews/${review.slug}`} className="bg-white p-3 d-block border-bottom">
                  <span className="visually-hidden">{review.productName} Dentist Review</span>
                  <img
                    src={review.image}
                    loading="lazy"
                    decoding="async"
                    className="w-100"
                    style={{ height: '220px', objectFit: 'contain' }}
                    alt={review.imageAlt}
                  />
                </Link>
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-2 gap-2 flex-wrap">
                    <span className="fs-14 fw-600 id-color">{review.category}</span>
                    <span className="badge bg-color text-white px-2 py-1">
                      {review.overallScore.toFixed(1)} / 5.0
                    </span>
                  </div>
                  <Link href={`/reviews/${review.slug}`}>
                    <h3 className="fs-22 mb-2">{review.productName} Dentist Review</h3>
                  </Link>
                  <div className="fs-13 text-muted mb-2">
                    Reviewed by Dr. Jeinner Guerra · {review.updatedDate}
                  </div>
                  <p className="mb-3 op-8 flex-grow-1">{review.verdictTitle}</p>
                  <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
                    <Link className="btn-plus" href={`/reviews/${review.slug}`}>
                      <i className="fa fa-plus"></i>
                      <span>Read Dentist Review</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
