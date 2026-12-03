import {
  Calculator,
  CheckCircle2,
  MessageSquare,
  Phone,
  RefreshCw,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AssetImage } from '@/components/shared/AssetImage';
import { CallToActionBanner } from '@/components/shared/CallToActionBanner';
import { ASSETS } from '@/data/assets';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { usePageMeta } from '@/hooks/usePageMeta';
import { getTelHref, getWhatsAppHref } from '@/lib/contact';

const SERVICE_ICONS = [Calculator, Wrench, ShieldCheck, RefreshCw, Zap] as const;

export function ServicesPage() {
  usePageMeta({
    title:
      'Free Load Calculation, UPS Installation, AMC & Battery Buyback | Integrated Power Systems',
    description:
      'Free on-site load check, professional UPS and stabilizer installation, Annual Maintenance Contracts (AMC), old battery exchange, and emergency repair support.',
  });

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border-subtle bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
            INSTALLATION, AMC &amp; BATTERY EXCHANGE
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-[2.125rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink-primary md:text-[2.75rem]">
            End-to-End Installation, Maintenance &amp; Battery Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
            We do not just sell boxes. Our technicians inspect, install, maintain, and repair your power systems so you enjoy complete peace of mind.
          </p>
        </div>
      </section>

      {/* 5 Detailed Service Blocks */}
      <section className="border-b border-border-subtle bg-muted-surface py-12 md:py-20">
        <div className="mx-auto max-w-[1280px] space-y-6 px-4 md:px-6 lg:space-y-8">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Wrench;
            const asset = service.imageKey
              ? ASSETS[service.imageKey as keyof typeof ASSETS]
              : null;

            return (
              <article
                key={service.id}
                className="rounded-[8px] border border-border-subtle bg-surface p-6 md:p-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Left: Service Details */}
                  <div className="min-w-0 space-y-5 lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#000000] bg-accent text-on-accent font-mono text-sm font-bold">
                        {service.number}
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold tracking-[0.06em] text-ink-muted uppercase">
                          IPS Field Service
                        </p>
                        <h2 className="font-display text-xl font-bold text-ink-primary md:text-2xl">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-base leading-relaxed text-ink-secondary">
                      {service.summary}
                    </p>

                    <div className="rounded-[6px] border border-border-subtle bg-muted-surface p-4">
                      <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                        Who It&apos;s For
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink-primary">
                        {service.whoItsFor}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                      <Button asChild variant="primary">
                        <a href={getTelHref()}>
                          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {service.ctaLabel}:{' '}
                            <span className="font-mono tabular-nums whitespace-nowrap">
                              {COMPANY.phoneDisplay}
                            </span>
                          </span>
                        </a>
                      </Button>

                      <Button asChild variant="outline">
                        <a
                          href={getWhatsAppHref(
                            `Hello Laxman.V, I would like to book ${service.whatsappTopic}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          Book on WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>

                  {/* Right: Verified Installation Photo (Service #2) OR Crisp Numbered Spec Panel */}
                  <div className="min-w-0 lg:col-span-5">
                    {asset ? (
                      <div className="space-y-2.5 rounded-[8px] border border-border-subtle bg-muted-surface p-3">
                        <AssetImage
                          src={asset.src}
                          alt={asset.alt}
                          aspectRatio="4:3"
                          dimensionsLabel="2048×1536"
                          fallbackLabel={service.title}
                          objectPosition={asset.objectPosition}
                        />
                        <p className="font-mono text-xs text-ink-muted">
                          Actual IPS rack &amp; cabling execution — Thirupati Hospital, Mancherial.
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-[8px] border border-border-subtle bg-muted-surface p-5 md:p-6">
                        <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                          <span className="font-mono text-xs font-semibold tracking-[0.06em] text-ink-primary uppercase">
                            What&apos;s Included
                          </span>
                          <Icon
                            className="h-5 w-5 text-ink-secondary"
                            aria-hidden="true"
                          />
                        </div>
                        <ul className="mt-4 space-y-3">
                          {service.whatsIncluded.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-status-success"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CallToActionBanner
        eyebrow="NEED URGENT FIELD ASSISTANCE?"
        headline="Schedule a Technician Visit or Emergency Support Today"
        subtext="Call +91-9652742757 directly to reach Laxman.V for free site load audits, AMC contracts, battery exchange quotes, or breakdown support."
      />
    </>
  );
}
