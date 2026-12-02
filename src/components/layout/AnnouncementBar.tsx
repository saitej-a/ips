import { Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getTelHref } from '@/lib/contact';

export function AnnouncementBar() {
  return (
    <div className="bg-[#2B2D42] px-3 py-1.5 text-white md:px-6 md:py-2">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs md:text-sm">
        <span className="text-[#C7CEDB]">
          10+ Years of Trusted Power Backup &amp; Voltage Protection Across Telangana
        </span>
        <span className="hidden text-[#8D99AE] sm:inline" aria-hidden="true">
          |
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-white">
          <span>Free Site Load Check:</span>
          <a
            href={getTelHref()}
            className="inline-flex items-center gap-1 rounded-[4px] font-mono font-semibold text-[#F8F32B] underline-offset-4 hover:underline whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F32B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B2D42]"
          >
            <Phone className="h-3 w-3" aria-hidden="true" />
            {COMPANY.phoneDisplay}
          </a>
        </span>
      </div>
    </div>
  );
}
