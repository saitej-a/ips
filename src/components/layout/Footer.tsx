import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '@/data/assets';
import { COMPANY } from '@/data/company';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { getMailtoHref, getTelHref } from '@/lib/contact';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact Us' },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-[#1C1E2E] pb-20 pt-12 text-[#C7CEDB] md:pb-12 md:pt-16">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4 xl:gap-10">
          {/* Column 1: Brand Summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F32B]">
              <span className="inline-flex items-center rounded-lg border border-border-subtle bg-white px-2.5 py-1.5">
                <img
                  src={ASSETS.logo.src}
                  alt={ASSETS.logo.alt}
                  className="h-9 w-auto object-contain"
                />
              </span>
            </Link>
            <div>
              <p className="font-display text-base font-bold tracking-tight text-white">
                INTEGRATED POWER SYSTEMS
              </p>
              <p className="mt-1 font-mono text-xs font-medium text-[#F8F32B]">
                {COMPANY.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#C7CEDB]">
              Serving homeowners, shopkeepers, hospitals, and industries for over 10 years with authorized Online UPS systems, Servo Stabilizers, CVT units, Inverters, Tubular/SMF/Lithium Batteries, and Solar solutions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.08em] text-[#F8F32B] uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[28px] items-center text-[#C7CEDB] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F32B] rounded-[4px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.08em] text-[#F8F32B] uppercase">
              Product Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/products?category=${category.slug}`}
                    className="inline-flex min-h-[28px] items-center text-[#C7CEDB] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F32B] rounded-[4px]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs font-semibold tracking-[0.08em] text-[#F8F32B] uppercase">
              Contact &amp; Locations
            </h2>
            <div className="space-y-3 text-sm">
              <p className="text-xs font-medium text-[#8D99AE]">
                {COMPANY.legalTitle}
              </p>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F8F32B]" aria-hidden="true" />
                <div className="space-y-1 break-words">
                  <p className="font-semibold text-white">Mancherial Showroom:</p>
                  <p>{COMPANY.mancherialAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8D99AE]" aria-hidden="true" />
                <div className="space-y-1 break-words">
                  <p className="font-semibold text-white">Hyderabad Service Point:</p>
                  <p>{COMPANY.hyderabadAddress}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F8F32B]" aria-hidden="true" />
                <a
                  href={getTelHref()}
                  className="font-mono font-semibold text-white hover:text-[#F8F32B] whitespace-nowrap tabular-nums"
                >
                  {COMPANY.phoneDisplay} ({COMPANY.contactPerson})
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F8F32B]" aria-hidden="true" />
                <a
                  href={getMailtoHref()}
                  className="break-all text-white hover:text-[#F8F32B]"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={COMPANY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F8F32B] hover:underline"
                >
                  Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F8F32B] hover:underline"
                >
                  Facebook Page
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#3E425E] pt-6 text-xs text-[#8D99AE] sm:flex sm:items-center sm:justify-between">
          <p>{COMPANY.copyright}</p>
          <p className="mt-2 sm:mt-0 font-mono">
            Direct Support: {COMPANY.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
