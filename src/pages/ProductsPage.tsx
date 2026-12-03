import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Phone,
  SearchX,
  SlidersHorizontal,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AssetImage } from '@/components/shared/AssetImage';
import { ASSETS } from '@/data/assets';
import { COMPANY } from '@/data/company';
import { PRODUCT_CATEGORIES, PRODUCTS } from '@/data/products';
import { usePageMeta } from '@/hooks/usePageMeta';
import { getTelHref, getWhatsAppHref } from '@/lib/contact';
import { cn } from '@/lib/utils';

const FILTER_TABS = [
  { slug: 'all', label: 'All Products' },
  ...PRODUCT_CATEGORIES.map((category) => ({
    slug: category.slug,
    label: category.shortName,
  })),
] as const;

export function ProductsPage() {
  usePageMeta({
    title:
      'Online UPS, Servo Stabilizers, CVT, Inverters, Batteries & Solar | Integrated Power Systems',
    description:
      'Explore Elnova, Vertiv, Fuji (Consul), Microtek Online UPS, Servo Stabilizers, CVT, Exide, Amaron, Quanta & Lithium batteries, and Solar systems. Call +91-9652742757 for sizing.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') ?? 'all';

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const handleSelectCategory = (slug: string) => {
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  return (
    <>
      {/* Page Header & Reassurance Note */}
      <section className="border-b border-border-subtle bg-canvas py-10 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
                VERIFIED HARDWARE CATALOG
              </p>
              <h1 className="mt-2 font-display text-[2.125rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink-primary md:text-[2.75rem]">
                Power Backup, Voltage Stabilization &amp; Solar Products
              </h1>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary md:text-lg">
                Select a category below to compare features and call us directly for exact kVA or battery Ah sizing and availability.
              </p>
            </div>

            <div className="rounded-[8px] border border-border-subtle bg-muted-surface p-4 lg:max-w-sm">
              <p className="font-mono text-xs font-semibold text-ink-primary uppercase">
                Why Capacity Sizing Comes First
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Every building has different starting surges and backup hours. We verify your load before quoting so you never buy an undersized or oversized unit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Bar */}
      <div className="sticky top-[113px] z-20 border-b border-border-subtle bg-surface py-3 sm:top-[97px] md:top-[105px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 md:flex-row md:items-center md:justify-between md:px-6">
          <nav
            aria-label="Product Categories"
            className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => handleSelectCategory(tab.slug)}
                  aria-pressed={isActive}
                  className={cn(
                    'inline-flex min-h-[44px] shrink-0 items-center rounded-[6px] border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E]',
                    isActive
                      ? 'border-[1.5px] border-[#000000] bg-accent text-on-accent dark:border-accent'
                      : 'border-border-subtle bg-muted-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary'
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <span className="shrink-0 font-mono text-xs font-semibold text-ink-muted tabular-nums">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'system' : 'systems'}
          </span>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      <section className="border-b border-border-subtle bg-muted-surface py-10 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          {filteredProducts.length === 0 ? (
            <Card className="mx-auto max-w-lg p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[6px] border border-border-subtle bg-muted-surface text-ink-primary">
                <SearchX className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-ink-primary">
                No products found in this category
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                We couldn&apos;t find any products matching that filter. Reset the filter to view all power backup systems or call us directly for help.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => handleSelectCategory('all')}
                >
                  Reset Filter
                </Button>
                <Button asChild variant="outline">
                  <a href={getTelHref()} className="whitespace-nowrap">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums">
                      Call {COMPANY.phoneDisplay}
                    </span>
                  </a>
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {filteredProducts.map((product) => {
                const asset = product.imageKey
                  ? ASSETS[product.imageKey as keyof typeof ASSETS]
                  : null;
                return (
                  <Card
                    key={product.id}
                    className="hardware-card flex h-full flex-col justify-between"
                  >
                    <div>
                      <CardHeader className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="indigo">{product.brand}</Badge>
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-status-success">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Free Site Sizing
                          </span>
                        </div>

                        <AssetImage
                          src={asset?.src ?? null}
                          alt={asset?.alt ?? product.name}
                          aspectRatio={product.aspectRatio}
                          dimensionsLabel={product.dimensionsLabel}
                          fallbackLabel={product.fallbackLabel}
                          objectPosition={asset?.objectPosition}
                        />

                        <div>
                          <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink-muted uppercase">
                            {product.categoryLabel}
                          </p>
                          <CardTitle className="mt-1">{product.name}</CardTitle>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <div className="rounded-[6px] border border-border-subtle bg-muted-surface p-3">
                          <p className="font-mono text-[11px] font-semibold tracking-[0.05em] text-ink-muted uppercase">
                            Best For
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-ink-primary">
                            {product.bestFor}
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed text-ink-secondary">
                          {product.description}
                        </p>

                        <ul className="divide-y divide-border-subtle rounded-[6px] border border-border-subtle">
                          {product.highlights.map((item) => (
                            <li
                              key={item}
                              className="px-3 py-2 font-mono text-xs text-ink-secondary"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </div>

                    <CardFooter className="mt-auto flex flex-col gap-2.5 border-t border-border-subtle pt-4">
                      <Button asChild variant="primary" className="w-full">
                        <a href={getTelHref()}>
                          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            Call{' '}
                            <span className="font-mono tabular-nums whitespace-nowrap">
                              {COMPANY.phoneDisplay}
                            </span>{' '}
                            for Sizing
                          </span>
                        </a>
                      </Button>

                      <Button asChild variant="outline" className="w-full">
                        <a
                          href={getWhatsAppHref(
                            `Hello Laxman.V, I would like sizing guidance and availability for ${product.name} (${product.categoryLabel}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          Ask on WhatsApp
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Mini Guided Selector Banner */}
      <section className="bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[8px] border border-border-strong bg-[#2B2D42] p-6 text-white md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#F8F32B] uppercase">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                30-SECOND MATCH TOOL
              </div>
              <h2 className="font-display text-2xl font-bold text-white">
                Not sure which capacity fits? Use our 3-Step Power Selector
              </h2>
              <p className="text-sm text-[#C7CEDB]">
                Tell us your property type, power problem, and connected appliances to get an instant recommendation.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <Link to="/#product-selector">
                  <span>Open Power Selector</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-[#8D99AE] bg-[#1C1E2E] text-white hover:bg-[#232537] hover:text-white sm:w-auto"
              >
                <a href={getTelHref()} className="whitespace-nowrap">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono tabular-nums">
                    {COMPANY.phoneDisplay}
                  </span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
