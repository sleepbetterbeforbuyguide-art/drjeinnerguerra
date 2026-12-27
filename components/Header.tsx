import Link from 'next/link';
import BrandLogo from './BrandLogo';

export default function Header({
  className = "transparent scroll-light",
  useHeaderInner = false
}: {
  className?: string;
  useHeaderInner?: boolean;
}) {
  const isLightHeader = className.includes('header-light');
  const rowClassName = useHeaderInner ? "de-flex sm-pt10 header-inner" : "de-flex sm-pt10";

  return (
    <header className={className} data-base-class={className}>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className={rowClassName}>
              <div className="de-flex-col">
                {/* logo begin */}
                <div id="logo">
                  <Link href="/" aria-label="Dr. Jeinner Guerra Home" title="Dr. Jeinner Guerra Home">
                    <span className="visually-hidden">Dr. Jeinner Guerra Home</span>
                    <span className="logo-main logo">
                      <BrandLogo variant={isLightHeader ? 'dark' : 'white'} />
                    </span>
                    <span className="logo-scroll logo-2">
                      <BrandLogo variant="dark" />
                    </span>
                    <span className="logo-mobile">
                      <BrandLogo variant={isLightHeader ? 'dark' : 'white'} />
                    </span>
                  </Link>
                </div>
                {/* logo end */}
              </div>
              <div className="de-flex-col header-col-mid">
                {/* mainemenu begin */}
                <ul id="mainmenu">
                  <li>
                    <Link className="menu-item" href="/">Home</Link>
                  </li>
                  <li>
                    <Link className="menu-item" href="/services">Services</Link>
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
                      <li><Link href="/services/dental-products-reviews">Dental Products &amp; Reviews</Link></li>
                      <li><Link href="/materials">E.max &amp; Zirconia Lab</Link></li>
                      <li><Link href="/services">All Dental Services</Link></li>
                    </ul>
                  </li>
                  <li><Link className="menu-item" href="/dentists">Dr. Jeinner Guerra</Link></li>
                  <li><Link className="menu-item" href="/about">About</Link></li>
                  <li><Link className="menu-item" href="/reviews">Reviews</Link></li>
                  <li><Link className="menu-item" href="/blog">Blog</Link></li>
                  <li><Link className="menu-item" href="/contact">Contact</Link></li>
                </ul>
                {/* mainmenu end */}
              </div>
              <div className="de-flex-col">
                <div className="menu_side_area">
                  <Link href="/booking" className="btn-main fx-slide"><span>Book Consultation</span></Link>
                  <span id="menu-btn"></span>
                </div>

                <div id="btn-extra">
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
