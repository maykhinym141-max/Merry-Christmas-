import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import type { MemoryPhoto } from '../types/gift';

interface MemoriesSectionProps {
  memories: MemoryPhoto[];
}

function PolaroidImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="flex h-[220px] w-full flex-col items-center justify-center rounded-[3px] bg-gradient-to-br from-[#1b4332] to-[#0e241b] text-[#e6c173]/80 gap-2 px-4">
        <ImageOff className="h-7 w-7" />
        <span className="font-display text-sm text-[#fdf6e9]/90">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-[220px] w-full rounded-[3px] object-cover bg-[#e5d8c5]"
    />
  );
}

export function MemoriesSection({ memories }: MemoriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeMemory = activeIndex !== null ? memories[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, memories.length]);

  return (
    <section
      id="memories"
      className="relative z-[2] mx-auto max-w-[1000px] px-5 py-20 sm:py-24 text-center scroll-mt-16"
    >
      <h2 className="font-display text-[2rem] sm:text-[2.4rem] font-semibold text-[#e6c173] mb-2">
        Our Memories
      </h2>
      <p className="text-[0.96rem] text-[#d8ccb8] mb-12">
        Little moments with you that I will treasure forever
      </p>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {memories.map((memory, idx) => (
          <button
            key={memory.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            style={{ transform: `rotate(${memory.rotation}deg)` }}
            className="group relative rounded-[6px] bg-[#fdf6e9] p-3 pb-6 text-[#2b2118] shadow-[0_12px_28px_rgba(0,0,0,0.38)] transition-transform duration-300 hover:!rotate-0 hover:scale-[1.03] focus-visible:!rotate-0 focus-visible:scale-[1.02] cursor-pointer text-center"
          >
            <div className="overflow-hidden rounded-[3px] mb-3.5">
              <PolaroidImage src={memory.src} alt={memory.caption} />
            </div>
            <div className="font-display text-[1.05rem] font-semibold text-[#2b2118]">
              {memory.caption}
            </div>
            <div className="mt-0.5 text-[0.78rem] text-[#6b5b4b]">{memory.date}</div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activeMemory && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091711]/90 p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-[680px] rounded-2xl border border-[#e6c173]/35 bg-[#fdf6e9] p-4 sm:p-6 text-[#2b2118] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close memory photo"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#091711]/75 text-[#fdf6e9] hover:bg-[#7a1c28] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative overflow-hidden rounded-lg bg-[#e5d8c5]">
              <img
                src={activeMemory.src}
                alt={activeMemory.caption}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 text-left">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#7a1c28]">
                  {activeMemory.caption}
                </h3>
                <p className="text-xs text-[#6b5b4b] mt-0.5">
                  {activeMemory.date}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>
                    Photo {activeIndex + 1} of {memories.length}
                  </span>
                </p>
                {activeMemory.note && (
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3a2d22] max-w-[50ch]">
                    {activeMemory.note}
                  </p>
                )}
              </div>

              {memories.length > 1 && (
                <div className="flex items-center gap-2 shrink-0 self-end">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + memories.length) % memories.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7a1c28]/25 text-[#7a1c28] hover:bg-[#7a1c28] hover:text-[#fdf6e9] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setActiveIndex((activeIndex + 1) % memories.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7a1c28]/25 text-[#7a1c28] hover:bg-[#7a1c28] hover:text-[#fdf6e9] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
