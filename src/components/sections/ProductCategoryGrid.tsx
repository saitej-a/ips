import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BatteryCharging,
  Cpu,
  Gauge,
  Server,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PRODUCT_CATEGORIES } from '@/data/products';
import type { ProductCategorySlug } from '@/types';

const CATEGORY_ICONS: Record<ProductCategorySlug, typeof Server> = {
  'online-ups': Server,
  stabilizers: Gauge,
  cvt: ShieldAlert,
  inverters: Cpu,
  batteries: BatteryCharging,
  solar: Sun,
};

export function ProductCategoryGrid() {
  return (
    <section className="border-b border-border-subtle bg-canvas py-12 md:py-20">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
            6 CORE PRODUCT CATEGORIES
          </p>
          <h2 className="mt-2 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
            Authorized Power Products Built to Last
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary md:text-base">
            We supply, install, and service genuine equipment from India&apos;s most trusted power brands.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {PRODUCT_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.slug];
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: [0.2, 0, 0, 1],
                }}
              >
                <Card className="hardware-card flex h-full flex-col justify-between">
                  <div>
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-border-subtle bg-muted-surface text-ink-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <Badge variant="default">Authorized</Badge>
                      </div>
                      <CardTitle className="pt-3">{category.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {category.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {category.brands.map((brand) => (
                          <span
                            key={brand}
                            className="rounded-[4px] border border-border-subtle bg-muted-surface px-2 py-0.5 font-mono text-xs text-ink-secondary"
                          >
                            {brand}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </div>

                  <CardFooter className="border-t border-border-subtle pt-4">
                    <Link
                      to={`/products?category=${category.slug}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-between text-sm font-semibold text-ink-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E] rounded-[4px]"
                    >
                      <span>{category.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
