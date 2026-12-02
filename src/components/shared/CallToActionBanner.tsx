import { MessageSquare, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COMPANY } from '@/data/company';
import { getTelHref, getWhatsAppHref } from '@/lib/contact';

interface CallToActionBannerProps {
  eyebrow?: string;
  headline: string;
  subtext: string;
  whatsappMessage?: string;
}

export function CallToActionBanner({
  eyebrow = 'DIRECT TECHNICAL GUIDANCE',
  headline,
  subtext,
  whatsappMessage = 'Hello Laxman.V, I would like guidance on selecting the right power backup system.',
}: CallToActionBannerProps) {
  return (
    <section className="border-y border-border-subtle bg-[#2B2D42] py-12 text-white md:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#F8F32B] uppercase">
            {eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
            {headline}
          </h2>
          <p className="text-sm leading-relaxed text-[#C7CEDB] md:text-base">
            {subtext}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
            <a href={getTelHref()} className="whitespace-nowrap">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                Call {COMPANY.phoneDisplay}
              </span>
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full border-[#8D99AE] bg-[#1C1E2E] text-white hover:bg-[#232537] hover:text-white sm:w-auto"
          >
            <a
              href={getWhatsAppHref(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
