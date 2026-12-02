import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COMPANY } from '@/data/company';
import { usePageMeta } from '@/hooks/usePageMeta';
import { getTelHref } from '@/lib/contact';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | Integrated Power Systems',
    description:
      'The requested page could not be found. Browse power backup products or call +91-9652742757.',
  });

  return (
    <section className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-xl px-4 text-center md:px-6">
        <p className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-muted uppercase">
          ERROR 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-primary md:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          The page you tried to open does not exist or has been moved. Return to our home page, browse our product lineup, or call us directly for sizing help.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="primary" size="lg">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/products">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Browse Products
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <a href={getTelHref()} className="whitespace-nowrap">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                Call {COMPANY.phoneDisplay}
              </span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
