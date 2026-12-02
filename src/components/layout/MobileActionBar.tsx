import { MessageSquare, Phone } from 'lucide-react';
import { getTelHref, getWhatsAppHref } from '@/lib/contact';

export function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-2 border-t border-border-strong bg-surface md:hidden"
    >
      <a
        href={getTelHref()}
        className="flex min-h-[44px] items-center justify-center gap-2 bg-[#2B2D42] px-3 text-sm font-semibold text-white transition-colors active:bg-[#1C1E2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F8F32B]"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        href={getWhatsAppHref(
          'Hello Integrated Power Systems, I would like help choosing a UPS, stabilizer, inverter, or battery.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[44px] items-center justify-center gap-2 border-l border-[#000000] bg-[#F8F32B] px-3 text-sm font-semibold text-[#000000] transition-colors active:bg-[#EAE415] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#000000]"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
