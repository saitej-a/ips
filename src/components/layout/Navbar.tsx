import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageSquare, Phone } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { COMPANY } from '@/data/company';
import type { Theme } from '@/hooks/useTheme';
import { getTelHref, getWhatsAppHref } from '@/lib/contact';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
] as const;

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  hideLogo?: boolean;
}

export function Navbar({ theme, onToggleTheme, hideLogo = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="border-b border-border-subtle bg-surface">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-4 px-4 md:px-6">
        {/* Brand Logo (transparent SVG adapted to active theme) */}
        <Link
          to="/"
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E]"
          aria-label="Integrated Power Systems — Go to Home"
        >
          <BrandLogo
            svgId="navbar-brand-logo-svg"
            hideSvg={hideLogo}
            surface={theme}
            className="h-10 lg:h-12"
          />
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex md:items-center md:gap-3 lg:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E] rounded-[4px]',
                  isActive
                    ? 'text-ink-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#F8F32B]'
                    : 'text-ink-secondary hover:text-ink-primary'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Cluster */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          {/* Desktop/Tablet Primary Call CTA */}
          <Button
            asChild
            variant="primary"
            size="default"
            className="hidden whitespace-nowrap md:inline-flex md:px-3.5 lg:px-5"
          >
            <a href={getTelHref()} className="whitespace-nowrap">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden lg:inline font-mono tabular-nums">
                Call {COMPANY.phoneDisplay}
              </span>
              <span className="lg:hidden">Call Now</span>
            </a>
          </Button>

          {/* Mobile Drawer Trigger */}
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="md:hidden border-border-subtle"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[calc(100vw-2rem)] p-5 sm:max-w-md">
              <DialogHeader className="pr-10">
                <DialogTitle className="font-display text-lg">
                  Integrated Power Systems
                </DialogTitle>
                <DialogDescription>
                  Navigate to products, services, hospital proof, or call{' '}
                  <span className="font-mono font-semibold text-ink-primary whitespace-nowrap">
                    {COMPANY.phoneDisplay}
                  </span>
                  .
                </DialogDescription>
              </DialogHeader>

              <nav
                aria-label="Mobile Navigation"
                className="mt-4 flex flex-col divide-y divide-border-subtle border-y border-border-subtle"
              >
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-[48px] items-center justify-between px-2 text-base font-semibold transition-colors',
                        isActive
                          ? 'bg-muted-surface text-ink-primary'
                          : 'text-ink-secondary hover:bg-muted-surface hover:text-ink-primary'
                      )
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-5 flex flex-col gap-2.5">
                <Button asChild variant="primary" size="lg" className="w-full">
                  <a href={getTelHref()} onClick={() => setMobileOpen(false)}>
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums whitespace-nowrap">
                      Call {COMPANY.phoneDisplay}
                    </span>
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a
                    href={getWhatsAppHref(
                      'Hello Laxman.V, I need help choosing a power backup system.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
