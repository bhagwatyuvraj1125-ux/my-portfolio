import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, ImagePlus, X } from 'lucide-react';
import { MICRO_TRANSITION } from '../../lib/motion';
import type { ProjectGallerySlot } from '../../types/portfolio';
import { Card } from '../ui/Card';

export interface ProjectGalleryProps {
  projectTitle: string;
  slots: ProjectGallerySlot[];
}

/**
 * Clean minimal project photographs gallery with distinct placeholder paths and
 * an interactive fullscreen Lightbox viewer supporting keyboard navigation (ESC, Left/Right).
 */
export function ProjectGallery({ projectTitle, slots }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedSlots, setFailedSlots] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % slots.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((current) =>
          current === null ? null : (current - 1 + slots.length) % slots.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, slots.length]);

  const activeSlot = activeIndex !== null ? slots[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
        {slots.map((slot, idx) => (
          <Card
            key={slot.id}
            padding="none"
            interactive
            className="overflow-hidden border-[#CBD5E1] bg-white flex flex-col cursor-pointer group"
            onClick={() => setActiveIndex(idx)}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${slot.label} placeholder`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveIndex(idx);
              }
            }}
          >
            <div className="relative aspect-[16/10] flex flex-col items-center justify-center gap-3 p-6 bg-[#F8FAFC] engineering-grid-bg border-b border-[#E2E8F0]">
              <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] group-hover:text-[#2563EB] group-hover:border-[#2563EB]/40 transition-colors">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>

              {slot.hasRealImage && !failedSlots[slot.id] ? (
                <img
                  src={slot.path}
                  alt={`${projectTitle} – ${slot.label}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlots((prev) => ({ ...prev, [slot.id]: true }))
                  }
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#2563EB]">
                    <ImagePlus className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B] text-center break-all">
                    {slot.path}
                  </span>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-[15px] font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  {slot.label}
                </h3>
                <span className="font-mono tabular-nums text-[11px] text-[#64748B]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[13px] text-[#475569] leading-relaxed">
                {slot.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Clean Lightbox viewer */}
      <AnimatePresence>
        {activeSlot && activeIndex !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MICRO_TRANSITION}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0F172A]/45"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${projectTitle} – ${activeSlot.label}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={MICRO_TRANSITION}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-lg border border-[#E2E8F0] bg-white overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.16)]"
            >
              <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4 bg-white">
                <div className="flex flex-col">
                  <span className="font-display text-base font-semibold text-[#0F172A]">
                    {activeSlot.label}
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    {projectTitle} · {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(slots.length).padStart(2, '0')}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close gallery viewer"
                  onClick={() => setActiveIndex(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/9] bg-[#F8FAFC] engineering-grid-bg flex flex-col items-center justify-center gap-4 p-8">
                {activeSlot.hasRealImage && !failedSlots[activeSlot.id] ? (
                  <img
                    src={activeSlot.path}
                    alt={`${projectTitle} – ${activeSlot.label}`}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlots((prev) => ({ ...prev, [activeSlot.id]: true }))
                    }
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <>
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB]">
                      <ImagePlus className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div className="text-center flex flex-col gap-1.5 max-w-lg">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        Image Placeholder Reserved
                      </p>
                      <p className="font-mono text-xs text-[#2563EB] break-all">
                        public{activeSlot.path}
                      </p>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {activeSlot.description}
                      </p>
                    </div>
                  </>
                )}

                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + slots.length) % slots.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setActiveIndex((activeIndex + 1) % slots.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer shadow-sm"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
