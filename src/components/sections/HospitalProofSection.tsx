import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AssetImage } from '@/components/shared/AssetImage';
import { ASSETS } from '@/data/assets';
import { INSTALLATIONS } from '@/data/installations';

export function HospitalProofSection() {
  const featured = [INSTALLATIONS[0], INSTALLATIONS[2]];

  return (
    <section className="border-b border-border-subtle bg-canvas py-12 md:py-20">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
              PROVEN HEALTHCARE INSTALLATIONS
            </p>
            <h2 className="mt-2 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
              Trusted by the Best Hospitals for Best Care for Best People
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary md:text-base">
              Hospitals cannot afford even a single second of power loss. Leading healthcare centers across Telangana—including Gowthami Multi Speciality Hospital (Armoor), Little Star Children Hospital (Kothagudem), Thirupati Hospital (Mancherial), and Sahasra Care Hospitals—rely on Integrated Power Systems for critical power protection.
            </p>
          </div>

          <Button asChild variant="primary" size="default" className="self-start md:self-auto shrink-0">
            <Link to="/testimonials">
              <span>View All 5 Real Installations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {featured.map((item, idx) => {
            const asset = ASSETS[item.imageKey as keyof typeof ASSETS];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.08,
                  ease: [0.2, 0, 0, 1],
                }}
              >
                <Card className="hardware-card flex h-full flex-col overflow-hidden">
                  <div className="border-b border-border-subtle bg-muted-surface p-3">
                    <AssetImage
                      src={asset.src}
                      alt={asset.alt}
                      aspectRatio={item.aspectRatio}
                      dimensionsLabel={
                        item.aspectRatio === '1:1'
                          ? '800×800'
                          : item.aspectRatio === '3:4'
                            ? '600×800'
                            : '800×600'
                      }
                      fallbackLabel={item.facilityName}
                      objectPosition={asset.objectPosition}
                    />
                  </div>
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="indigo">Verified Site</Badge>
                      {item.installationDate && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.installationDate}
                        </span>
                      )}
                    </div>
                    <CardTitle className="pt-2">{item.facilityName}</CardTitle>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}, Telangana
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="rounded-[4px] border border-border-subtle bg-muted-surface px-3 py-2 font-mono text-xs font-semibold text-ink-primary">
                      {item.systemInstalled}
                    </p>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {item.impact}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
