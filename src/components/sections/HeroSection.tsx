import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowDown,
  Building2,
  Calculator,
  Clock,
  MessageSquare,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AssetImage } from '@/components/shared/AssetImage';
import { ASSETS } from '@/data/assets';
import { COMPANY } from '@/data/company';
import { getTelHref, getWhatsAppHref } from '@/lib/contact';

const TRUST_ITEMS = [
  {
    icon: Clock,
    label: '10+ Years Serving Telangana',
  },
  {
    icon: Building2,
    label: 'Trusted by Leading Multi-Speciality Hospitals',
  },
  {
    icon: Calculator,
    label: 'Free On-Site Load Calculation',
  },
  {
    icon: Zap,
    label: 'Fast Emergency Breakdown Support',
  },
] as const;

const UI_EASE: [number, number, number, number] = [0.2, 0, 0, 1];

// 5 seamless 40-unit sine cycles (x = 0..200) for continuous GPU-composited scrolling inside a 120-unit viewport
const SINE_WAVE_PATH =
  'M 0 16 C 7 2, 13 2, 20 16 C 27 30, 33 30, 40 16 C 47 2, 53 2, 60 16 C 67 30, 73 30, 80 16 C 87 2, 93 2, 100 16 C 107 30, 113 30, 120 16 C 127 2, 133 2, 140 16 C 147 30, 153 30, 160 16 C 167 2, 173 2, 180 16 C 187 30, 193 30, 200 16';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-border-subtle bg-canvas py-10 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Column (7 cols on md+) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: UI_EASE }}
            className="min-w-0 md:col-span-7"
          >
            <p className="inline-flex items-center gap-2 rounded-[4px] border border-border-subtle bg-muted-surface px-3 py-1 font-mono text-xs font-medium tracking-[0.08em] text-ink-secondary uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-status-success" aria-hidden="true" />
              10+ YEARS OF RELIABLE POWER SOLUTIONS
            </p>

            <h1 className="mt-4 font-display text-[2.125rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink-primary md:text-[2.75rem] lg:text-[3.25rem]">
              Uninterrupted Power for Your Home, Shop, and Hospital.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
              From sudden power cuts to damaging voltage fluctuations, Integrated Power Systems keeps your lights, computers, and critical medical machines running safely.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <a href={getTelHref()}>
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Call Now:{' '}
                    <span className="font-mono tabular-nums whitespace-nowrap">
                      {COMPANY.phoneDisplay}
                    </span>
                  </span>
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                <a href="#product-selector">
                  <span>Help Me Choose a Product</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>

            <div className="mt-4">
              <a
                href={getWhatsAppHref(
                  'Hello Laxman.V, I need advice on a UPS, servo stabilizer, inverter, or battery.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E] rounded-[4px]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp — Get a Free Site Load Check</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column (5 cols on md+): Animated Power-Protection Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.08, ease: UI_EASE }}
            className="min-w-0 md:col-span-5"
          >
            <div className="overflow-hidden rounded-[8px] border border-border-strong bg-[#2B2D42] text-white">
              <div className="flex items-center justify-between border-b border-[#3E425E] px-4 py-2.5">
                <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#F8F32B] uppercase">
                  IPS Power Protection Lineup
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4ADE80]">
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                  0 ms Transfer
                </span>
              </div>

              <div className="bg-white p-2">
                <AssetImage
                  src={ASSETS.heroBanner.src}
                  alt={ASSETS.heroBanner.alt}
                  aspectRatio="16:9"
                  dimensionsLabel="960×434"
                  fallbackLabel="Integrated Power Systems Lineup"
                  loading="eager"
                />
              </div>

              {/* Animated Pure Sine Wave Readout Strip */}
              <div className="border-t border-[#3E425E] bg-[#1C1E2E] px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#8D99AE] uppercase">
                        Output Waveform
                      </p>
                      <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#3E425E] bg-[#2B2D42] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#4ADE80] tabular-nums">
                        <motion.span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: [1, 0.35, 1] }
                          }
                          transition={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  duration: 1.2,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                }
                          }
                        />
                        50 Hz
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                      Pure Sine Wave • Clean Regulated AC
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 120 32"
                    className="h-8 w-28 shrink-0 overflow-hidden rounded-[4px] border border-[#3E425E] bg-[#232537]"
                    aria-hidden="true"
                  >
                    <defs>
                      <clipPath id="hero-sine-clip">
                        <rect x="0" y="0" width="120" height="32" />
                      </clipPath>
                    </defs>
                    <line
                      x1="0"
                      y1="16"
                      x2="120"
                      y2="16"
                      stroke="#3E425E"
                      strokeWidth="1"
                    />
                    <line
                      x1="40"
                      y1="0"
                      x2="40"
                      y2="32"
                      stroke="#3E425E"
                      strokeWidth="0.75"
                      strokeDasharray="2 2"
                    />
                    <line
                      x1="80"
                      y1="0"
                      x2="80"
                      y2="32"
                      stroke="#3E425E"
                      strokeWidth="0.75"
                      strokeDasharray="2 2"
                    />
                    <g clipPath="url(#hero-sine-clip)">
                      <motion.path
                        d={SINE_WAVE_PATH}
                        fill="none"
                        stroke="#8D99AE"
                        strokeOpacity="0.3"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        initial={{ x: -20 }}
                        animate={
                          prefersReducedMotion ? { x: -20 } : { x: [-20, -60] }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 2.2,
                                repeat: Infinity,
                                ease: 'linear',
                              }
                        }
                      />
                      <motion.path
                        d={SINE_WAVE_PATH}
                        fill="none"
                        stroke="#F8F32B"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        initial={{ x: -40 }}
                        animate={
                          prefersReducedMotion ? { x: -40 } : { x: [-40, 0] }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 1.15,
                                repeat: Infinity,
                                ease: 'linear',
                              }
                        }
                      />
                    </g>
                  </svg>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#3E425E] pt-2.5 font-mono text-[11px] text-[#C7CEDB]">
                  <span>Pure Sine Wave</span>
                  <span aria-hidden="true" className="text-[#8D99AE]">•</span>
                  <span>0 ms Online Transfer</span>
                  <span aria-hidden="true" className="text-[#8D99AE]">•</span>
                  <span className="text-[#F8F32B]">Trusted by Leading Hospitals</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Item Trust Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 border-t border-border-subtle pt-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-[6px] border border-border-subtle bg-muted-surface px-4 py-3"
              >
                <Icon
                  className="h-5 w-5 shrink-0 text-ink-secondary"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-ink-primary">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
