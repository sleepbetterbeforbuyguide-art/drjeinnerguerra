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
                      <li><Link href="/services/cosmetic-dentistry">Porcelain Veneers &amp; Cosmetic</Link></li>
                      <li><Link href="/services/restorative-dentistry">Oral Rehabilitation</Link></li>
                      <li><Link href="/materials">E.max &amp; Zirconia Lab</Link></li>
                      <li><Link href="/services/general-dentistry">General Dentistry</Link></li>
                      <li><Link href="/services/orthodontics">Orthodontics &amp; Alignment</Link></li>
                      <li><Link href="/services/preventive-dentistry">Preventive Dentistry</Link></li>
                      <li><Link href="/services">All Services</Link></li>
                    </ul>
                  </li>
                  <li><Link className="menu-item" href="/dentists">Dr. Guerra &amp; Team</Link></li>
                  <li>
                    <Link className="menu-item" href="/about">About</Link>
                    <ul>
                      <li><Link href="/about">About Dr. Guerra</Link></li>
                      <li><Link href="/courses">Dental Courses</Link></li>
                      <li><Link href="/gallery">Smile Gallery</Link></li>
                      <li><Link href="/faq">FAQ</Link></li>
                    </ul>
                  </li>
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
