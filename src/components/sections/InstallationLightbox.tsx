import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, MapPin, Phone, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ASSETS } from '@/data/assets';
import { COMPANY } from '@/data/company';
import { getTelHref } from '@/lib/contact';
import type { InstallationItem } from '@/types';

interface InstallationLightboxProps {
  items: InstallationItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function InstallationLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: InstallationLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;
  const asset = currentItem
    ? ASSETS[currentItem.imageKey as keyof typeof ASSETS]
    : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null || !hasMultiple) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, hasMultiple, items.length, onNavigate]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        hideCloseButton
        className="w-[calc(100vw-1.5rem)] max-w-4xl border-border-strong bg-surface p-0 overflow-hidden"
      >
        {currentItem && asset && activeIndex !== null && (
          <div className="flex max-h-[92vh] flex-col">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-[#2B2D42] px-4 py-3 text-white">
              <div className="min-w-0">
                <DialogTitle className="font-display text-base font-bold text-white md:text-lg">
                  {currentItem.facilityName}
                </DialogTitle>
                <DialogDescription className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C7CEDB]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#F8F32B]" aria-hidden="true" />
                    {currentItem.location}
                  </span>
                  {currentItem.installationDate && (
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-[#F8F32B]" aria-hidden="true" />
                      {currentItem.installationDate}
                    </span>
                  )}
                  <span className="font-mono text-[#F8F32B]">
                    {activeIndex + 1} of {items.length}
                  </span>
                </DialogDescription>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[6px] border border-[#8D99AE] bg-[#1C1E2E] text-white transition-colors hover:bg-[#3E425E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F32B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Full-resolution image canvas */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#1C1E2E] p-3 md:p-6">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentItem.id}
                  src={asset.src}
                  alt={asset.alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[60vh] w-auto rounded-[4px] object-contain md:max-h-[68vh]"
                />
              </AnimatePresence>
            </div>

            {/* Bottom Details & Controls */}
            <div className="flex flex-col justify-between gap-3 border-t border-border-subtle bg-surface p-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-ink-primary">
                  {currentItem.systemInstalled}
                </p>
                <p className="text-xs text-ink-secondary">
                  {currentItem.impact}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {hasMultiple && (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Previous installation photo"
                      onClick={() =>
                        onNavigate(
                          (activeIndex - 1 + items.length) % items.length
                        )
                      }
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Next installation photo"
                      onClick={() =>
                        onNavigate((activeIndex + 1) % items.length)
                      }
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </>
                )}
                <Button asChild variant="primary" size="default">
                  <a href={getTelHref()} className="whitespace-nowrap">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums">
                      Call {COMPANY.phoneDisplay}
                    </span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
