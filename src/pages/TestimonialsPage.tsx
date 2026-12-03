import { useState } from 'react';
import { Calendar, MapPin, Quote, ZoomIn } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AssetImage } from '@/components/shared/AssetImage';
import { CallToActionBanner } from '@/components/shared/CallToActionBanner';
import { InstallationLightbox } from '@/components/sections/InstallationLightbox';
import { ASSETS } from '@/data/assets';
import { INSTALLATIONS, TESTIMONIAL_QUOTES } from '@/data/installations';
import { usePageMeta } from '@/hooks/usePageMeta';

export function TestimonialsPage() {
  usePageMeta({
    title: 'Hospital Installations & Client Testimonials | Integrated Power Systems',
    description:
      'See real Online UPS and 160 kVA Servo Stabilizer installations at Gowthami Multi Speciality Hospital, Little Star Children Hospital, Thirupati Hospital, and Sahasra Care Hospitals.',
  });

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border-subtle bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
            VERIFIED PROJECT GALLERY
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-[2.125rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink-primary md:text-[2.75rem]">
            Trusted by Leading Hospitals, Clinics &amp; Businesses
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
            Real installations completed and commissioned by the Integrated Power Systems team across Telangana. Click any installation photo to inspect details full screen.
          </p>
        </div>
      </section>

      {/* 5 Verified Installation Cards */}
      <section className="border-b border-border-subtle bg-muted-surface py-12 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {INSTALLATIONS.map((item, index) => {
              const asset = ASSETS[item.imageKey as keyof typeof ASSETS];
              return (
                <Card
                  key={item.id}
                  className="hardware-card flex h-full flex-col overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Enlarge installation photo for ${item.facilityName}, ${item.location}`}
                    className="group relative block w-full border-b border-border-subtle bg-muted-surface p-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E]"
                  >
                    <AssetImage
                      src={asset.src}
                      alt={asset.alt}
                      aspectRatio={item.aspectRatio}
                      dimensionsLabel={
                        item.aspectRatio === '1:1'
                          ? '800×800'
                          : item.aspectRatio === '3:4'
                            ? '600×800'
                            : item.aspectRatio === '4:5'
                              ? '800×1000'
                              : '800×600'
                      }
                      fallbackLabel={item.facilityName}
                      objectPosition={asset.objectPosition}
                    />
                    <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-secondary group-hover:text-ink-primary">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      Click to Enlarge
                    </span>
                  </button>

                  <CardHeader className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="indigo">Verified Site</Badge>
                      {item.installationDate && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.installationDate}
                        </span>
                      )}
                    </div>
                    <CardTitle>{item.facilityName}</CardTitle>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}, Telangana
                    </p>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between gap-3">
                    <p className="rounded-[4px] border border-border-subtle bg-muted-surface px-3 py-2 font-mono text-xs font-semibold text-ink-primary">
                      {item.systemInstalled}
                    </p>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {item.impact}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Feedback Quotes Grid */}
      <section className="border-b border-border-subtle bg-canvas py-12 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
              CLIENT PROJECT OUTCOMES
            </p>
            <h2 className="mt-2 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
              Commissioned Across Telangana Healthcare Facilities
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIAL_QUOTES.map((entry) => (
              <Card key={entry.id} className="flex h-full flex-col justify-between p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Quote
                      className="h-5 w-5 text-ink-muted"
                      aria-hidden="true"
                    />
                    <Badge variant="default">{entry.systemTag}</Badge>
                  </div>
                  <blockquote className="text-sm leading-relaxed text-ink-secondary md:text-base">
                    &ldquo;{entry.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <p className="font-display text-sm font-bold text-ink-primary">
                    {entry.author}
                  </p>
                  <p className="font-mono text-xs text-ink-muted">
                    {entry.location}, Telangana
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CallToActionBanner
        eyebrow="SIMILAR SETUP FOR YOUR FACILITY"
        headline="Need a Similar Setup for Your Hospital, Shop, or Home?"
        subtext="Call +91-9652742757 to speak with Laxman.V about Online UPS, Isolation Transformers, Three-Phase Servo Stabilizers, and Exide Powersafe battery banks."
        whatsappMessage="Hello Laxman.V, I saw your hospital installations and would like to discuss a similar power backup setup."
      />

      <InstallationLightbox
        items={INSTALLATIONS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
