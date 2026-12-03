import { Building2, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AssetImage } from '@/components/shared/AssetImage';
import { CallToActionBanner } from '@/components/shared/CallToActionBanner';
import { ASSETS } from '@/data/assets';
import { COMPANY } from '@/data/company';
import { usePageMeta } from '@/hooks/usePageMeta';

const COMMITMENTS = [
  {
    icon: CheckCircle2,
    title: 'Honest Capacity Sizing',
    body: 'We calculate your actual running load first. You never pay for oversized equipment you do not need, and you never risk under-sizing critical machines.',
  },
  {
    icon: ShieldCheck,
    title: 'Hospital-Grade Reliability',
    body: 'Trusted by the best hospitals for best care for best people—we bring the same disciplined wiring and safety standards from 20 kVA hospital rooms to your living room.',
  },
  {
    icon: MapPin,
    title: 'Local Accountability',
    body: 'Visit our showroom opposite Kotak Mahindra Bank on Market Road, Mancherial, or call us directly whenever you need service.',
  },
] as const;

export function AboutPage() {
  usePageMeta({
    title:
      'About Integrated Power Systems | 10+ Years Powering Homes & Hospitals',
    description:
      'Learn how Integrated Power Systems (Mancherial, Telangana) helps homeowners, shops, and leading hospitals stay protected from power cuts and voltage fluctuations.',
  });

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border-subtle bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
            ABOUT INTEGRATED POWER SYSTEMS
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-[2.125rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink-primary md:text-[2.75rem]">
            10+ Years of Keeping Homes, Shops, and Hospitals Powered
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
            Based in Mancherial and serving clients across Telangana, Integrated Power Systems combines honest technical advice with dependable after-sales service.
          </p>
        </div>
      </section>

      {/* Story & Leadership Split Section */}
      <section className="border-b border-border-subtle bg-muted-surface py-12 md:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-4 md:grid-cols-12 md:px-6 lg:gap-12">
          <div className="min-w-0 space-y-5 md:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-muted uppercase">
              OUR STORY &amp; LEADERSHIP
            </p>
            <h2 className="font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
              Multi-Brand Advice Built Around Your Real Load
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary">
              For more than a decade, Integrated Power Systems (IPS) has helped homeowners, retail shopkeepers, diagnostic centers, and multi-speciality hospitals stay safe from power cuts and unstable grid voltage.
            </p>
            <p className="text-base leading-relaxed text-ink-secondary">
              Led by <strong className="font-semibold text-ink-primary">{COMPANY.contactPerson}</strong>, our team believes buying power backup should never feel confusing. Instead of pushing a single brand, we carry Elnova, Vertiv, Fuji (Consul), Microtek, Exide, Amaron, and Quanta—so you get the exact system that fits your electrical load and long-term maintenance needs.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="rounded-[6px] border border-border-subtle bg-surface p-4">
                <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                  Mancherial Showroom
                </p>
                <p className="mt-1 text-sm text-ink-primary">
                  {COMPANY.mancherialAddress}
                </p>
              </div>
              <div className="rounded-[6px] border border-border-subtle bg-surface p-4">
                <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                  Hyderabad Service Point
                </p>
                <p className="mt-1 text-sm text-ink-primary">
                  {COMPANY.hyderabadAddress}
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 md:col-span-6">
            <div className="overflow-hidden rounded-[8px] border border-border-strong bg-surface p-3">
              <AssetImage
                src={ASSETS.servicesOverview.src}
                alt={ASSETS.servicesOverview.alt}
                aspectRatio="1:1"
                dimensionsLabel="720×720"
                fallbackLabel="Complete Power Solutions"
                objectPosition={ASSETS.servicesOverview.objectPosition}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Commitments */}
      <section className="border-b border-border-subtle bg-canvas py-12 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
              WHY CUSTOMERS STAY WITH US
            </p>
            <h2 className="mt-2 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
              Three Commitments Behind Every Installation
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="hardware-card h-full">
                  <CardHeader>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-border-subtle bg-muted-surface text-ink-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CardTitle className="pt-3">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {item.body}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Authorized Brands Matrix */}
      <section className="border-b border-border-subtle bg-muted-surface py-12 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
              AUTHORIZED BRAND PORTFOLIO
            </p>
            <h2 className="mt-2 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
              Trusted Manufacturers We Supply &amp; Service
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.authorizedBrands.map((brand) => (
              <div
                key={brand.name}
                className="flex items-start gap-3 rounded-[8px] border border-border-subtle bg-surface p-5"
              >
                <Building2
                  className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-lg font-bold text-ink-primary">
                    {brand.name}
                  </p>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {brand.scope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToActionBanner
        eyebrow="FREE SITE LOAD VISIT"
        headline="Want an Honest Recommendation for Your Building?"
        subtext="Speak directly with Laxman.V on +91-9652742757 to schedule a free site load visit for your home, shop, clinic, or hospital."
      />
    </>
  );
}
