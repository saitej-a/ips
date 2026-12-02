import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, RefreshCw, ShieldCheck, Wrench, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/sections/HeroSection';
import { GuidedPowerSelector } from '@/components/sections/GuidedPowerSelector';
import { ProductCategoryGrid } from '@/components/sections/ProductCategoryGrid';
import { HospitalProofSection } from '@/components/sections/HospitalProofSection';
import { CallToActionBanner } from '@/components/shared/CallToActionBanner';
import { SERVICES } from '@/data/services';
import { usePageMeta } from '@/hooks/usePageMeta';

const SERVICE_ICONS = [Calculator, Wrench, ShieldCheck, RefreshCw, Zap] as const;

export function HomePage() {
  usePageMeta({
    title:
      'Integrated Power Systems | Online UPS, Servo Stabilizer, Inverters & Batteries in Mancherial',
    description:
      '10+ years of trusted power backup solutions in Telangana. Authorized dealers & installers for Elnova, Vertiv, Fuji, Microtek Online UPS, Servo Stabilizers, Exide, Amaron & Quanta batteries, and Solar systems. Call +91-9652742757.',
  });

  return (
    <>
      <HeroSection />
      <GuidedPowerSelector />
      <ProductCategoryGrid />

      {/* Key Services Strip */}
      <section className="border-b border-border-subtle bg-muted-surface py-12 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
                FIELD ENGINEERING &amp; AFTER-SALES SUPPORT
              </p>
              <h2 className="mt-2 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
                Complete Support From Load Check to Annual Maintenance
              </h2>
            </div>

            <Button asChild variant="outline" size="default" className="self-start md:self-auto">
              <Link to="/services">
                <span>Explore All 5 Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index] ?? Wrench;
              return (
                <Card
                  key={service.id}
                  className="hardware-card flex h-full flex-col justify-between"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-border-subtle bg-muted-surface text-ink-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-ink-muted">
                        {service.number}
                      </span>
                    </div>
                    <CardTitle className="pt-2 text-base md:text-lg">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between gap-4">
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {service.summary}
                    </p>
                    <Link
                      to="/services"
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-ink-primary hover:underline"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <HospitalProofSection />

      <CallToActionBanner
        eyebrow="READY FOR AN HONEST SIZING CHECK?"
        headline="Talk Directly With Laxman.V for Exact kVA & Battery Advice"
        subtext="No guesswork, no inflated wattage. Call or message us on WhatsApp for a free on-site load check anywhere across Mancherial, Armoor, Karimnagar, Kothagudem, and Hyderabad."
      />
    </>
  );
}
