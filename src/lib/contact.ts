import { COMPANY } from '@/data/company';

/** Returns a tel: href for direct phone calling. */
export function getTelHref(): string {
  return `tel:${COMPANY.phoneRaw}`;
}

/** Returns a mailto: href for direct email inquiries. */
export function getMailtoHref(subject?: string): string {
  if (!subject) {
    return `mailto:${COMPANY.email}`;
  }
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}`;
}

/** Returns a pre-filled WhatsApp wa.me link with proper URI encoding. */
export function getWhatsAppHref(message: string): string {
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
