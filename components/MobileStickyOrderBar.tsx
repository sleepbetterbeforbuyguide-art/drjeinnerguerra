'use client';

import { useEffect, useState } from 'react';

export default function MobileStickyOrderBar({
  productName,
  officialUrl,
  overallScore,
}: {
  productName: string;
  officialUrl: string;
  overallScore: number;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 340);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`mobile-sticky-order-bar d-lg-none ${visible ? 'is-visible' : ''}`}
      role="region"
      aria-label={`${productName} official purchase bar`}
    >
      <div className="container">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <div className="min-w-0">
            <div className="fw-bold text-dark fs-14 lh-sm text-truncate">
              {productName} Official Website
            </div>
            <div className="fs-12 fw-600 id-color lh-sm text-truncate">
              Exclusive Discount Is Waiting ({overallScore.toFixed(1)}★)
            </div>
          </div>
          <a
            href={officialUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="btn-main mobile-sticky-order-btn flex-shrink-0 text-nowrap"
          >
            <span>Buy Now</span>
          </a>
        </div>
      </div>
    </div>
  );
}
