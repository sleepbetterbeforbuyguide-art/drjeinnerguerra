'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Gallery() {
  const [filter, setFilter] = useState('*');

  const galleryItems = [
    { id: 1, category: 'dentists', image: '/images/doctor/dr-jeinner-guerra.jpg' },
    { id: 2, category: 'services', image: '/images/doctor/veneer-3.jpg' },
    { id: 3, category: 'services', image: '/images/doctor/veneer-1.jpg' },
    { id: 4, category: 'services', image: '/images/doctor/veneer-2.jpg' },
    { id: 5, category: 'services', image: '/images/doctor/veneer-4.jpg' },
    { id: 6, category: 'services', image: '/images/doctor/veneer-5.jpg' },
    { id: 7, category: 'services', image: '/images/doctor/veneer-6.jpg' },
    { id: 8, category: 'facilities', image: '/images/gallery/l1.webp' },
    { id: 9, category: 'facilities', image: '/images/gallery/l2.webp' },
    { id: 10, category: 'facilities', image: '/images/gallery/l3.webp' },
    { id: 11, category: 'facilities', image: '/images/gallery/l4.webp' },
    { id: 12, category: 'facilities', image: '/images/gallery/l5.webp' },
  ];

  const filteredItems = filter === '*' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <>
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1 className="wow fadeInUp">Gallery</h1>
              <div className="border-bottom my-3"></div>
              <ul className="crumb wow fadeInDown">
                <li><Link href="/">Home</Link></li>
                <li className="active">Gallery</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <section id="section-gallery" className="bg-light">
        <div className="container">

          <div className="row">
            <div className="col-md-12 text-center">
              <ul id="filters" className="wow fadeInUp" data-wow-delay="0s">
                <li><a href="#" onClick={(e) => { e.preventDefault(); setFilter('*'); }} className={filter === '*' ? "selected" : ""}>View All</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setFilter('dentists'); }} className={filter === 'dentists' ? "selected" : ""}>Dr. Jeinner Guerra</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setFilter('services'); }} className={filter === 'services' ? "selected" : ""}>Veneer Results</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setFilter('facilities'); }} className={filter === 'facilities' ? "selected" : ""}>Clinic &amp; Care</a></li>
              </ul>
            </div>
          </div>

          <div id="gallery" className="row g-3 wow fadeIn" data-wow-delay=".3s">
            {filteredItems.map(item => (
              <div key={item.id} className={`col-md-3 col-sm-6 col-12 item ${item.category}`}>
                <a href={item.image} className="image-popup d-block hover">
                  <div className="relative overflow-hidden rounded-1">
                    <div className="absolute start-0 w-100 hover-op-1 p-5 abs-middle z-2 text-center text-white z-3">
                      View
                    </div>
                    <div className="absolute start-0 w-100 h-100 overlay-black-5 hover-op-1 z-2"></div>
                    <img src={item.image} className="w-100 hover-scale-1-2" alt="" />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>    
    </>
  );
}
