# Dr. Jeinner Guerra — Cosmetic Dentistry & Smile Design (`drjeinnerguerra.com`)

Official Next.js website for **Dr. Jeinner Guerra** (`@odjeinnerguerra`), specializing in ultra-thin porcelain veneers (*lentes cerámicos*), Digital Smile Design, and comprehensive oral rehabilitation.

## Tech Stack
- **Framework:** Next.js 16 (App Router, Static Export `output: 'export'`)
- **UI:** React 19, TypeScript, Bootstrap + custom CSS
- **Forms:** EmailJS (`@emailjs/browser`) with `mailto:` fallback

## Development
```bash
npm install
npm run dev
```

## Production Build (Static Export -> `out/`)
```bash
npm run build
```

## Customization
- Central contact, domain, social, and clinic metadata live in `lib/siteConfig.ts`.
- Configure EmailJS keys in `components/BookingForm.tsx` and `components/ContactForm.tsx`.
