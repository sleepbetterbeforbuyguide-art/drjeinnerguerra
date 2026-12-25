import Link from 'next/link';
import GalleryGrid from '@/components/GalleryGrid';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Smile Design Gallery & Porcelain Veneer Cases',
  description:
    'Explore ultra-thin porcelain veneer (lentes cerámicos) smile results, studio portraits, and dental care spaces by Dr. Jeinner Guerra.',
  path: '/gallery',
  keywords: [
    'porcelain veneers before and after gallery',
    'lentes ceramicos smile results',
    'Dr. Jeinner Guerra smile gallery',
  ],
});

export default function Gallery() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />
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
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
