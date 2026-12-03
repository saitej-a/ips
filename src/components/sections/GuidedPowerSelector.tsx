import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  MessageSquare,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { COMPANY } from '@/data/company';
import { getTelHref, getWhatsAppHref } from '@/lib/contact';
import {
  buildSelectorWhatsAppMessage,
  getSelectorRecommendation,
  LOAD_OPTIONS,
  PROBLEM_OPTIONS,
  PROPERTY_OPTIONS,
} from '@/lib/selectorEngine';
import { cn } from '@/lib/utils';
import type { LoadOptionId, PowerProblem, PropertyType } from '@/types';

const UI_EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export function GuidedPowerSelector() {
  const [propertyType, setPropertyType] = useState<PropertyType>('home');
  const [powerProblem, setPowerProblem] = useState<PowerProblem>('outages');
  const [selectedLoads, setSelectedLoads] = useState<LoadOptionId[]>([]);

  const recommendation = useMemo(
    () => getSelectorRecommendation(propertyType, powerProblem, selectedLoads),
    [propertyType, powerProblem, selectedLoads]
  );

  const toggleLoad = (id: LoadOptionId) => {
    setSelectedLoads((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setPropertyType('home');
    setPowerProblem('outages');
    setSelectedLoads([]);
  };

  const selectedPropertyLabel =
    PROPERTY_OPTIONS.find((item) => item.id === propertyType)?.label ?? '';
  const selectedProblemLabel =
    PROBLEM_OPTIONS.find((item) => item.id === powerProblem)?.label ?? '';
  const whatsappMessage = buildSelectorWhatsAppMessage(
    propertyType,
    powerProblem,
    selectedLoads,
    recommendation
  );

  return (
    <section
      id="product-selector"
      className="scroll-mt-24 border-b border-border-subtle bg-muted-surface py-12 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
              NOT SURE WHAT YOU NEED? FIND IT IN 30 SECONDS
            </p>
            <h2 className="mt-2 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary md:text-[2.25rem]">
              Find the Right Power Backup Without Guessing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary md:text-base">
              Answer three simple steps below. We will match you with the right system—then call us to confirm the exact capacity for your load.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="self-start md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Choices
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start lg:gap-8">
          {/* Left Panel (7 Columns — 3 Input Steps) */}
          <div className="min-w-0 space-y-6 md:col-span-7">
            {/* Step 1: Property Type */}
            <fieldset className="rounded-[8px] border border-border-subtle bg-surface p-5 md:p-7">
              <legend
                id="selector-step-1-legend"
                className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-muted uppercase px-1"
              >
                Step 1 — Where will you use this system?
              </legend>
              <div
                role="radiogroup"
                aria-labelledby="selector-step-1-legend"
                className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {PROPERTY_OPTIONS.map((option) => {
                  const selected = propertyType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPropertyType(option.id)}
                      className={cn(
                        'flex min-h-[68px] flex-col items-start justify-center rounded-[6px] border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E]',
                        selected
                          ? 'border-[1.5px] border-[#000000] bg-accent text-on-accent dark:border-accent'
                          : 'border-border-subtle bg-surface text-ink-primary hover:border-border-strong hover:bg-muted-surface'
                      )}
                    >
                      <span className="text-sm font-bold">{option.label}</span>
                      <span
                        className={cn(
                          'mt-1 text-xs',
                          selected ? 'text-[#2B2D42]' : 'text-ink-muted'
                        )}
                      >
                        {option.examples}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Power Problem */}
            <fieldset className="rounded-[8px] border border-border-subtle bg-surface p-5 md:p-7">
              <legend
                id="selector-step-2-legend"
                className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-muted uppercase px-1"
              >
                Step 2 — What power problem do you want to solve?
              </legend>
              <div
                role="radiogroup"
                aria-labelledby="selector-step-2-legend"
                className="mt-3 space-y-2.5"
              >
                {PROBLEM_OPTIONS.map((option) => {
                  const selected = powerProblem === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPowerProblem(option.id)}
                      className={cn(
                        'flex min-h-[54px] w-full items-center justify-between gap-3 rounded-[6px] border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E]',
                        selected
                          ? 'border-[1.5px] border-[#000000] bg-accent text-on-accent dark:border-accent'
                          : 'border-border-subtle bg-surface text-ink-primary hover:border-border-strong hover:bg-muted-surface'
                      )}
                    >
                      <div>
                        <p className="text-sm font-bold">{option.label}</p>
                        <p
                          className={cn(
                            'mt-0.5 text-xs',
                            selected ? 'text-[#2B2D42]' : 'text-ink-muted'
                          )}
                        >
                          {option.hint}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                          selected
                            ? 'border-[#000000] bg-[#000000] text-[#F8F32B]'
                            : 'border-border-strong bg-transparent'
                        )}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 3: Appliances / Load Checklist */}
            <fieldset className="rounded-[8px] border border-border-subtle bg-surface p-5 md:p-7">
              <legend className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-muted uppercase px-1">
                Step 3 — Which appliances need power? (Optional, Multi-Select)
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {LOAD_OPTIONS.map((option) => {
                  const checked = selectedLoads.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleLoad(option.id)}
                      className={cn(
                        'flex min-h-[48px] items-center gap-3 rounded-[6px] border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E]',
                        checked
                          ? 'border-[1.5px] border-border-strong bg-muted-surface text-ink-primary'
                          : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-strong'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border',
                          checked
                            ? 'border-[#000000] bg-accent text-on-accent'
                            : 'border-border-strong bg-surface'
                        )}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Right Panel (5 Columns — Sticky Recommendation Instrument Card) */}
          <div className="min-w-0 md:col-span-5 md:sticky md:top-24">
            <div className="rounded-[8px] border border-[#3E425E] bg-[#2B2D42] p-6 text-white md:p-7">
              <div className="flex items-center justify-between gap-2 border-b border-[#3E425E] pb-4">
                <span className="font-mono text-xs font-semibold tracking-[0.08em] text-[#F8F32B] uppercase">
                  Recommended Match
                </span>
                <Badge
                  variant="indigo"
                  className="border-[#8D99AE] bg-[#1C1E2E] text-[#C7CEDB]"
                >
                  Free Sizing Check
                </Badge>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${propertyType}-${powerProblem}-${selectedLoads.join(',')}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: UI_EASE }}
                  className="mt-5 space-y-4"
                >
                  <div>
                    <p className="font-mono text-xs text-[#C7CEDB]">
                      Recommended for You:
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold leading-snug text-white md:text-2xl">
                      {recommendation.headline}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#C7CEDB]">
                    {recommendation.reason}
                  </p>

                  {/* Selected Summary Pills */}
                  <div className="space-y-2 border-y border-[#3E425E] py-3.5">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#8D99AE] uppercase">
                      Your Selection
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-[4px] border border-[#8D99AE]/50 bg-[#1C1E2E] px-2.5 py-1 font-mono text-xs text-white">
                        {selectedPropertyLabel}
                      </span>
                      <span className="rounded-[4px] border border-[#8D99AE]/50 bg-[#1C1E2E] px-2.5 py-1 font-mono text-xs text-white">
                        {selectedProblemLabel}
                      </span>
                      {selectedLoads.map((id) => {
                        const label =
                          LOAD_OPTIONS.find((item) => item.id === id)?.label ??
                          id;
                        return (
                          <span
                            key={id}
                            className="rounded-[4px] border border-[#F8F32B]/50 bg-[#1C1E2E] px-2.5 py-1 font-mono text-xs text-[#F8F32B]"
                          >
                            {label}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#8D99AE] uppercase">
                      Recommended Options / Brands
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {recommendation.recommendedBrands.map((brand) => (
                        <span
                          key={brand}
                          className="rounded-[4px] bg-[#F8F32B] px-2.5 py-1 font-mono text-xs font-semibold text-[#000000]"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="rounded-[6px] border border-[#3E425E] bg-[#1C1E2E] p-3.5 text-xs leading-relaxed text-[#C7CEDB]">
                    Every building has a different electrical load. Call{' '}
                    <span className="font-semibold text-white">
                      {COMPANY.contactPerson}
                    </span>{' '}
                    directly so we can verify your wattage and recommend the exact kVA or Ah model—no guesswork or overspending.
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-col gap-3">
                <Button asChild variant="primary" size="lg" className="w-full">
                  <a href={getTelHref()}>
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Call{' '}
                      <span className="font-mono tabular-nums whitespace-nowrap">
                        {COMPANY.phoneDisplay}
                      </span>{' '}
                      to Confirm Capacity
                    </span>
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full border-[#8D99AE] bg-[#1C1E2E] text-white hover:bg-[#232537] hover:text-white"
                >
                  <a
                    href={getWhatsAppHref(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Send Selection on WhatsApp
                  </a>
                </Button>

                <Link
                  to={`/products?category=${recommendation.categorySlug}`}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 text-xs font-semibold text-[#F8F32B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F32B] rounded-[4px]"
                >
                  <span>Browse {recommendation.recommendedCategory}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
