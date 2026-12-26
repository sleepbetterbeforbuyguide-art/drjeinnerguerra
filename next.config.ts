import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    unoptimized: true,
  },
  // Purane WordPress URLs -> naye pages (permanent = 308).
  // trailingSlash: true ke saath source bina trailing slash ke likhte hain;
  // Next.js dono variants ko match karke destination par bhejta hai.
  async redirects() {
    return [
      { source: '/lentes-ceramicos', destination: '/services/cosmetic-dentistry/', permanent: true },
      { source: '/sede-colombia', destination: '/contact/', permanent: true },
      { source: '/odontologia-integral', destination: '/services/', permanent: true },
      { source: '/ceromero', destination: '/services/cosmetic-dentistry/', permanent: true },
      { source: '/elementor-938', destination: '/', permanent: true },
      { source: '/hello-world', destination: '/blog/', permanent: true },
    ];
  },
};

export default nextConfig;
