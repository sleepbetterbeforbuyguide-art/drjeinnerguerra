import type { Metadata, Viewport } from "next";
import { Inter, Urbanist } from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10244b",
};
import HeaderWrapper from "@/components/HeaderWrapper";
import Preloader from "@/components/Preloader";
import Footer from "@/components/Footer";
import ScriptHandler from "@/components/ScriptHandler";
import BrandLogo from "@/components/BrandLogo";
import ImageProtection from "@/components/ImageProtection";
import { siteConfig } from "@/lib/siteConfig";

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.domain}/#website`,
      url: `${siteConfig.domain}/`,
      name: siteConfig.brandName,
      inLanguage: "en-US",
      publisher: { "@id": `${siteConfig.domain}/#clinic` },
    },
    {
      "@type": ["Dentist", "MedicalBusiness"],
      "@id": `${siteConfig.domain}/#clinic`,
      name: siteConfig.brandName,
      url: `${siteConfig.domain}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.domain}/images/brand-logo-dark.png`,
      },
      image: `${siteConfig.domain}/images/brand-logo-dark.png`,
      description: siteConfig.description,
      telephone: "+16513143273",
      email: siteConfig.email,
      priceRange: "$$$",
      medicalSpecialty: ["Cosmetic Dentistry", "Prosthodontics", "Oral Rehabilitation"],
      availableLanguage: ["English", "Spanish"],
      knowsLanguage: ["en", "es"],
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Colombia" },
        { "@type": "Country", name: "Spain" },
      ],
      openingHours: "Mo-Sa 08:00-19:00",
      address: {
        "@type": "PostalAddress",
        streetAddress: "50 5th Ave",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10011",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.7336,
        longitude: -73.9947,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cosmetic & Restorative Dental Treatments",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ultra-Thin Porcelain Veneers (Lentes Cerámicos)" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Smile Design (3D Mock-Up Preview)" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Oral Rehabilitation & Bite Stabilization" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "E.max & Zirconia Ceramic Lab Restorations" } },
        ],
      },
      sameAs: [siteConfig.instagramUrl, siteConfig.facebookUrl],
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.domain}/#doctor`,
      name: "Dr. Jeinner Guerra",
      jobTitle: "Cosmetic Dentist, Smile Design Specialist & Clinical Educator",
      worksFor: { "@id": `${siteConfig.domain}/#clinic` },
      affiliation: [
        { "@type": "Organization", name: "Porcelainveneers LAB S.A.S." },
        { "@type": "Organization", name: "Biodentium Academy" },
      ],
      knowsLanguage: ["English", "Spanish"],
      sameAs: [siteConfig.instagramUrl, siteConfig.facebookUrl],
      knowsAbout: [
        "Porcelain Veneers",
        "Lentes Cerámicos",
        "Digital Smile Design",
        "E.max Lithium Disilicate",
        "Zirconia Oral Rehabilitation",
        "Minimally Invasive Cosmetic Dentistry",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "Dr. Jeinner Guerra | Porcelain Veneers & Smile Design",
    template: "%s | Dr. Jeinner Guerra",
  },
  description: siteConfig.description,
  keywords: [
    "Dr. Jeinner Guerra",
    "porcelain veneers",
    "lentes cerámicos",
    "Digital Smile Design",
    "E.max porcelain veneers",
    "oral rehabilitation",
    "cosmetic dentist Barranquilla",
    "porcelain veneers for USA patients",
  ],
  authors: [{ name: "Dr. Jeinner Guerra", url: `${siteConfig.domain}/about/` }],
  creator: "Dr. Jeinner Guerra",
  publisher: siteConfig.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "none",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Dr. Jeinner Guerra | Porcelain Veneers & Smile Design",
    description: siteConfig.description,
    url: `${siteConfig.domain}/`,
    siteName: siteConfig.brandName,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${siteConfig.domain}/images/og-clinic.jpg`,
        width: 1200,
        height: 630,
        alt: "Dr. Jeinner Guerra — Cosmetic Dentistry & Smile Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Jeinner Guerra | Porcelain Veneers & Smile Design",
    description: siteConfig.description,
    images: [`${siteConfig.domain}/images/og-clinic.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${urbanist.variable}`}>
      <head>
        <meta name="google-site-verification" content="9EFcB0dtXdA8TNnLRBYviT7gwfQQjOF30Z6B0jyf41s" />
        <meta name="msvalidate.01" content="DE99200810174477BF8CEFB4BAE4C3E5" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PS3Q8TJS"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());`,
          }}
        />
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Dr. Jeinner Guerra" />
        <link rel="publisher" href={`${siteConfig.domain}/`} />
        <link rel="manifest" href="/site.webmanifest" />
        <link href="/css/bootstrap.min.css" rel="stylesheet" type="text/css" id="bootstrap" />
        <link href="/css/plugins.css" rel="stylesheet" type="text/css" />
        <link href="/css/swiper.css" rel="stylesheet" type="text/css" />
        <link href="/css/style.css?v=2027" rel="stylesheet" type="text/css" />
        <link id="colors" href="/css/colors/scheme-01.css" rel="stylesheet" type="text/css" />
        <link href="/css/responsive-fixes.css?v=2027j" rel="stylesheet" type="text/css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
      </head>
      <body>
        <ImageProtection />
        <ScriptHandler />
        <div id="wrapper">
          <a href="#top" id="back-to-top" aria-label="Back to top" title="Back to top"><span className="visually-hidden">Back to top</span></a>

          {/* preloader begin */}
          <Preloader />
          {/* preloader end */}

          <HeaderWrapper />
          
          {/* content begin */}
          <div className="no-bottom no-top" id="content">
            <div id="top"></div>
            {children}
          </div>
          {/* content end */}

          <Footer />
        </div>
        
        {/* overlay content begin */}
        <div id="extra-wrap" className="text-light">
            <div id="btn-close">
                <span></span>
                <span></span>
            </div>

            <div id="extra-content">
                <BrandLogo variant="white" />

                <div className="spacer-30-line"></div>

                <div className="drawer-heading">Signature Treatments</div>
                <ul className="ul-check">
                    <li><Link href="/services/cosmetic-dentistry">Porcelain Veneers (Lentes Cerámicos)</Link></li>
                    <li><Link href="/services/cosmetic-dentistry">Digital Smile Design</Link></li>
                    <li><Link href="/services/restorative-dentistry">Oral Rehabilitation</Link></li>
                    <li><Link href="/services/general-dentistry">General Dentistry</Link></li>
                    <li><Link href="/services/preventive-dentistry">Preventive Dentistry</Link></li>
                    <li><Link href="/services/orthodontics">Orthodontics</Link></li>
                </ul>

                <div className="spacer-30-line"></div>

                <div className="drawer-heading">Contact &amp; Concierge</div>
                <div><i className="icofont-clock-time me-2 op-5"></i>{siteConfig.hours} ({siteConfig.languages})</div>
                <div><i className="icofont-location-pin me-2 op-5"></i>{siteConfig.address}</div>
                <div><i className="icofont-envelope me-2 op-5"></i>{siteConfig.email}</div>

                <div className="spacer-30-line"></div>

                <div className="drawer-heading">About Dr. Jeinner Guerra</div>
                <p>Led by Dr. Jeinner Guerra ({siteConfig.instagramHandle}), our practice delivers general, cosmetic, restorative, orthodontic, periodontal, pediatric, and urgent dental care alongside evidence-based nutrition and oral care reviews.</p>

                <div className="social-icons">
                    <a href={siteConfig.instagramUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="Instagram" title="Instagram"><i className="fa-brands fa-instagram"></i><span className="visually-hidden">Instagram</span></a>
                    <a href={siteConfig.facebookUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="Facebook" title="Facebook"><i className="fa-brands fa-facebook-f"></i><span className="visually-hidden">Facebook</span></a>
                    <a href={siteConfig.whatsappUrl} target="_blank" rel="nofollow noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><i className="fa-brands fa-whatsapp"></i><span className="visually-hidden">WhatsApp</span></a>
                    <Link href="/contact" aria-label="Contact Dr. Jeinner Guerra" title="Contact Dr. Jeinner Guerra"><i className="fa-solid fa-envelope"></i><span className="visually-hidden">Contact</span></Link>
                    <Link href="/booking" aria-label="Book Appointment" title="Book Appointment"><i className="fa-regular fa-calendar-check"></i><span className="visually-hidden">Book Appointment</span></Link>
                </div>
            </div>
        </div>
        
        <Script src="/js/plugins.js" strategy="afterInteractive" />
        <Script src="/js/on3step.js?v=2027" strategy="lazyOnload" />
        <Script src="/js/swiper.js" strategy="lazyOnload" />
        <Script src="/js/custom-marquee.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
