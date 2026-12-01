import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Smartphone } from 'lucide-react';
import type { ProjectScreenshot } from '@/data/projects';

interface DeviceMockupProps {
  screenshots?: ProjectScreenshot[];
  title: string;
  architecture?: string;
  gradient?: string;
  className?: string;
}

/**
 * Reusable visual showcase for project screenshots.
 * Renders an interactive screen switcher when multiple screenshots are provided,
 * and an honest fallback frame when screenshots are not yet attached.
 */
export default function DeviceMockup({
  screenshots = [],
  title,
  architecture,
  gradient = 'from-primary/20 to-accent/20',
  className = '',
}: DeviceMockupProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasScreenshots = screenshots.length > 0;
  const activeScreenshot = hasScreenshots
    ? screenshots[Math.min(activeIndex, screenshots.length - 1)]
    : null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-background/80 border-b border-white/10 ${className}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-15 pointer-events-none`} />

      {activeScreenshot ? (
        <div className="relative flex flex-col">
          <div className="relative h-56 sm:h-64 w-full overflow-hidden">
            <img
              src={activeScreenshot.src}
              alt={activeScreenshot.alt}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />

            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={`Previous ${title} screenshot`}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={`Next ${title} screenshot`}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
          </div>

          {screenshots.length > 1 && (
            <div className="flex items-center justify-center gap-2 py-2.5 px-4 bg-black/30 border-t border-white/5">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.src + idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    idx === activeIndex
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
        <div className="relative h-56 sm:h-64 w-full flex flex-col items-center justify-center p-6 text-center">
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
  );
}
