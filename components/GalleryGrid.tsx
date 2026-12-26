'use client';

import { useState } from 'react';

const galleryItems = [
  { id: 1, category: 'dentists', image: '/images/doctor/dr-jeinner-guerra-portrait.webp', label: 'Dr. Jeinner Guerra Clinical Portrait' },
  { id: 2, category: 'services', image: '/images/doctor/veneer-3.jpg', label: 'Ultra-thin porcelain veneers natural symmetry' },
  { id: 3, category: 'services', image: '/images/doctor/veneer-1.jpg', label: 'Lentes cerámicos smile design finish' },
  { id: 4, category: 'services', image: '/images/doctor/veneer-2.jpg', label: 'Minimal-prep E.max ceramic translucency' },
  { id: 5, category: 'services', image: '/images/doctor/veneer-4.jpg', label: 'Balanced anterior porcelain veneers' },
  { id: 6, category: 'services', image: '/images/doctor/veneer-5.jpg', label: 'Natural incisal edge detail in ceramic veneers' },
  { id: 7, category: 'services', image: '/images/doctor/veneer-6.jpg', label: 'Digital Smile Design final veneer bonding' },
  { id: 8, category: 'facilities', image: '/images/gallery/l1.webp', label: 'Modern dental consultation room' },
  { id: 9, category: 'facilities', image: '/images/gallery/l2.webp', label: 'Clinical dental diagnostics environment' },
  { id: 10, category: 'facilities', image: '/images/gallery/l3.webp', label: 'Patient care chair and illumination' },
  { id: 11, category: 'facilities', image: '/images/gallery/l4.webp', label: 'Sterile clinical preparation suite' },
  { id: 12, category: 'facilities', image: '/images/gallery/l5.webp', label: 'Digital smile planning workspace' },
];

export default function GalleryGrid() {
  const [filter, setFilter] = useState('*');

  const filteredItems =
    filter === '*'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <>
      <div className="row">
        <div className="col-md-12 text-center">
          <ul id="filters" className="wow fadeInUp" data-wow-delay="0s">
            <li>
              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  setFilter('*');
                }}
                className={filter === '*' ? 'selected' : ''}
              >
                View All
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  setFilter('dentists');
                }}
                className={filter === 'dentists' ? 'selected' : ''}
              >
                Dr. Jeinner Guerra
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  setFilter('services');
                }}
                className={filter === 'services' ? 'selected' : ''}
              >
                Veneer Results
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  setFilter('facilities');
                }}
                className={filter === 'facilities' ? 'selected' : ''}
              >
                Clinic &amp; Care
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div id="gallery" className="row g-3 wow fadeIn" data-wow-delay=".3s">
        {filteredItems.map((item) => (
          <div key={item.id} className={`col-md-3 col-sm-6 col-12 item ${item.category}`}>
            <a href={item.image} className="image-popup d-block hover">
              <div className="relative overflow-hidden rounded-1">
                <div className="absolute start-0 w-100 hover-op-1 p-5 abs-middle z-2 text-center text-white z-3">
                  View
                </div>
                <div className="absolute start-0 w-100 h-100 overlay-black-5 hover-op-1 z-2"></div>
                <img
                  src={item.image}
                  loading="lazy"
                  decoding="async"
                  className="w-100 hover-scale-1-2"
                  style={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
                  alt={item.label}
                />
              </div>
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
