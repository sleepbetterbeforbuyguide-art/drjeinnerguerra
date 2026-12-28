import Link from 'next/link';
import BrandLogo from './BrandLogo';
import { siteConfig } from '@/lib/siteConfig';

export default function Footer() {
  return (
    <footer className="section-dark">
      <div className="container">
        <div className="row gx-5">
          <div className="col-lg-4 col-sm-6">
            <div className="logo-footer">
              <BrandLogo variant="white" />
            </div>
            <div className="spacer-20"></div>
            <p>
              Led by {siteConfig.brandName} ({siteConfig.instagramHandle}), our dental practice provides comprehensive general, cosmetic, restorative, orthodontic, periodontal, pediatric, and emergency dental care—paired with oral wellness education, nutrition guidance, and honest product reviews.
            </p>

            <div className="social-icons mb-sm-30">
              <a href={siteConfig.instagramUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="Instagram" title="Instagram"><i className="fa-brands fa-instagram"></i><span className="visually-hidden">Instagram</span></a>
              <a href={siteConfig.facebookUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="Facebook" title="Facebook"><i className="fa-brands fa-facebook-f"></i><span className="visually-hidden">Facebook</span></a>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><i className="fa-brands fa-whatsapp"></i><span className="visually-hidden">WhatsApp</span></a>
              <Link href="/contact" aria-label="Contact by Email" title="Contact by Email"><i className="fa-solid fa-envelope"></i><span className="visually-hidden">Contact by Email</span></Link>
              <Link href="/booking" aria-label="Book Appointment" title="Book Appointment"><i className="fa-regular fa-calendar-check"></i><span className="visually-hidden">Book Appointment</span></Link>
            </div>
          </div>
          <div className="col-lg-4 col-sm-12 order-lg-1 order-sm-2">
            <div className="row">
              <div className="col-lg-6 col-sm-6">
                <div className="widget">
                  <h2 className="footer-heading">Practice</h2>
                  <ul>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About Us</Link></li>
                    <li><Link href="/materials">Ceramic Materials &amp; Lab</Link></li>
                    <li><Link href="/reviews">Dental Reviews</Link></li>
                    <li><Link href="/blog">Dental Blog</Link></li>
                    <li><Link href="/contact">Contact</Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 col-sm-6">
                <div className="widget">
                  <h2 className="footer-heading">Treatments</h2>
                  <ul>
                    <li><Link href="/services/general-dentistry">General Dentistry</Link></li>
                    <li><Link href="/services/cosmetic-dentistry">Cosmetic Dentistry</Link></li>
                    <li><Link href="/services/restorative-dentistry">Restorative Dentistry</Link></li>
                    <li><Link href="/services/orthodontics">Orthodontic Services</Link></li>
                    <li><Link href="/services/gum-periodontal-care">Gum &amp; Periodontal Care</Link></li>
                    <li><Link href="/services/pediatric-dentistry">Pediatric Dentistry</Link></li>
                    <li><Link href="/services/oral-surgery-emergency-care">Oral Surgery &amp; Emergency</Link></li>
                    <li><Link href="/services/oral-health-wellness">Oral Health &amp; Wellness</Link></li>
                    <li><Link href="/services/dental-health-nutrition">Dental Health &amp; Nutrition</Link></li>
                    <li><Link href="/services">All Dental Services</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6 order-lg-2 order-sm-1">
            <div className="widget">
              <h2 className="footer-heading">Contact &amp; Scheduling</h2>
              <div className="fw-bold text-white"><i className="icofont-location-pin me-2 id-color"></i>Clinic &amp; International Care</div>
              {siteConfig.address}

              <div className="spacer-20"></div>

              <div className="fw-bold text-white"><i className="icofont-phone me-2 id-color"></i>Phone &amp; WhatsApp</div>
              <a href={siteConfig.phoneHref} className="text-light">{siteConfig.phone}</a>

              <div className="spacer-20"></div>

              <div className="fw-bold text-white"><i className="icofont-envelope me-2 id-color"></i>Email</div>
              <a href={`mailto:${siteConfig.email}`} className="text-light">{siteConfig.email}</a>
            </div>
          </div>
        </div>
      </div>
      <div className="subfooter">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="de-flex">
                <div className="de-flex-col">
                  Copyright 2027 - {siteConfig.brandName} ({siteConfig.domainLabel})
                </div>
                <ul className="menu-simple">
                  <li><Link href="/reviews">Dental Reviews</Link></li>
                  <li><Link href="/blog">Dental Guides</Link></li>
                  <li><Link href="/booking">Book Consultation</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
