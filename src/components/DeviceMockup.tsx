import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Smartphone } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import type { ProjectScreenshot } from '@/data/projects';

interface DeviceMockupProps {
  screenshots?: ProjectScreenshot[];
  title: string;
  architecture?: string;
  gradient?: string;
  className?: string;
}

/**
 * Full-width mobile showcase for project screenshots.
 * Displays portrait screenshots inside a realistic smartphone frame with
 * contain behavior, side-peek context, slide counter, and click-to-zoom lightbox.
 */
export default function DeviceMockup({
  screenshots = [],
  title,
  architecture,
  gradient = 'from-primary/20 to-accent/20',
  className = '',
}: DeviceMockupProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasScreenshots = screenshots.length > 0;
  const safeIndex = hasScreenshots ? Math.min(activeIndex, screenshots.length - 1) : 0;
  const activeScreenshot = hasScreenshots ? screenshots[safeIndex] : null;
  const hasMultiple = screenshots.length > 1;

  const prevIndex = hasMultiple
    ? (safeIndex - 1 + screenshots.length) % screenshots.length
    : 0;
  const nextIndex = hasMultiple ? (safeIndex + 1) % screenshots.length : 0;

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <>
      <div
        className={`relative w-full overflow-hidden bg-[#0B0E14] border-b border-white/10 ${className}`}
      >
        {/* Project-themed ambient gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20 pointer-events-none`}
        />
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-tr ${gradient} opacity-20 blur-3xl pointer-events-none`}
        />

        {activeScreenshot ? (
          <div className="relative flex flex-col">
            {/* Consistent-height full-width showcase stage */}
            <div className="relative h-[360px] sm:h-[400px] w-full flex items-center justify-center px-12 py-5 overflow-hidden select-none">
              {/* Slide counter badge */}
              <div className="absolute top-3 right-3 z-20 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/90">
                {activeScreenshot.label && (
                  <span className="text-white/70 hidden sm:inline">
                    {activeScreenshot.label} ·
                  </span>
                )}
                <span>
                  {safeIndex + 1} / {screenshots.length}
                </span>
              </div>

              {/* Previous screen subtle side-peek (desktop/tablet) */}
              {hasMultiple && screenshots.length > 2 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={`View previous screen: ${screenshots[prevIndex].label ?? prevIndex + 1}`}
                  className="hidden sm:flex absolute left-10 md:left-14 z-0 h-[240px] w-[118px] rounded-[20px] border-[3px] border-zinc-800/80 bg-black/90 p-1 opacity-40 hover:opacity-70 scale-95 transition-all duration-300 overflow-hidden shadow-xl"
                >
                  <img
                    src={screenshots[prevIndex].src}
                    alt={screenshots[prevIndex].alt}
                    loading="lazy"
                    className="w-full h-full object-contain rounded-[15px]"
                  />
                </button>
              )}

              {/* Primary centered smartphone frame */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Enlarge ${activeScreenshot.alt}`}
                className="relative z-10 group/phone h-[312px] sm:h-[348px] aspect-[9/19] max-w-full rounded-[28px] border-[5px] border-zinc-800/95 ring-1 ring-white/15 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-1.5 flex flex-col items-center transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {/* Top speaker/camera notch pill */}
                <div className="w-12 h-1.5 rounded-full bg-zinc-800 mb-1 shrink-0" />

                {/* Device screen with object-contain */}
                <div className="relative w-full flex-1 rounded-[20px] overflow-hidden bg-zinc-950 flex items-center justify-center">
                  <img
                    src={activeScreenshot.src}
                    alt={activeScreenshot.alt}
                    loading="lazy"
                    className="w-full h-full object-contain object-center"
                  />

                  {/* Subtle zoom hint on hover */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover/phone:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 border border-white/20 text-xs font-medium text-white shadow-lg">
                      <Maximize2 size={13} /> Preview
                    </span>
                  </div>
                </div>
              </button>

              {/* Next screen subtle side-peek (desktop/tablet) */}
              {hasMultiple && screenshots.length > 2 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={`View next screen: ${screenshots[nextIndex].label ?? nextIndex + 1}`}
                  className="hidden sm:flex absolute right-10 md:right-14 z-0 h-[240px] w-[118px] rounded-[20px] border-[3px] border-zinc-800/80 bg-black/90 p-1 opacity-40 hover:opacity-70 scale-95 transition-all duration-300 overflow-hidden shadow-xl"
                >
                  <img
                    src={screenshots[nextIndex].src}
                    alt={screenshots[nextIndex].alt}
                    loading="lazy"
                    className="w-full h-full object-contain rounded-[15px]"
                  />
                </button>
              )}

              {/* Navigation arrows */}
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={`Previous ${title} screenshot`}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center border border-white/15 backdrop-blur-sm transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={`Next ${title} screenshot`}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center border border-white/15 backdrop-blur-sm transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Screen selector tabs */}
            {hasMultiple && (
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 py-2.5 px-3 bg-black/35 border-t border-white/5">
                {screenshots.map((shot, idx) => (
                  <button
                    key={shot.src + idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      idx === safeIndex
                        ? 'bg-primary text-white'
                        : 'text-muted-foreground hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {shot.label ?? `Screen ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="relative h-[360px] sm:h-[400px] w-full flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-3 text-muted-foreground">
              <Smartphone size={22} />
            </div>
            <p className="text-sm font-medium text-white/90">{title}</p>
            {architecture && (
              <p className="text-xs font-mono text-primary mt-1">{architecture}</p>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              Screenshots pending
            </p>
          </div>
        )}
      </div>

      {/* Full-size Lightbox Preview */}
      {activeScreenshot && (
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent className="max-w-3xl bg-[#0B0E14] border-white/15 text-white p-4 sm:p-6">
            <DialogTitle className="text-base sm:text-lg font-display text-white pr-8">
              {title}
              {activeScreenshot.label ? ` — ${activeScreenshot.label}` : ''}
            </DialogTitle>
            <DialogDescription className="text-xs font-mono text-muted-foreground">
              Screen {safeIndex + 1} of {screenshots.length}
            </DialogDescription>

            <div className="relative mt-2 flex items-center justify-center rounded-xl bg-black/50 border border-white/10 p-3 min-h-[55vh] max-h-[75vh]">
              <img
                src={activeScreenshot.src}
                alt={activeScreenshot.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg"
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous screenshot"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next screenshot"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
