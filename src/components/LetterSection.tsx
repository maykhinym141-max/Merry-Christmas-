import { useState } from 'react';
import { Heart, Mail, MailOpen } from 'lucide-react';
import type { LetterData } from '../types/gift';

interface LetterSectionProps {
  letter: LetterData;
}

export function LetterSection({ letter }: LetterSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      className="relative z-[2] mx-auto max-w-[1000px] px-5 py-20 sm:py-24 text-center scroll-mt-16"
    >
      <h2 className="font-display text-[2rem] sm:text-[2.4rem] font-semibold text-[#e6c173] mb-2">
        A Love Letter for You
      </h2>
      <p className="text-[0.96rem] text-[#d8ccb8] mb-10">
        Tap the envelope to read my note
      </p>

      <div className="mx-auto max-w-[580px]">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="group w-full rounded-2xl border-2 border-[#e6c173] bg-gradient-to-br from-[#7a1c28] to-[#5e131d] px-6 py-7 text-[#fdf6e9] shadow-[0_14px_34px_rgba(0,0,0,0.42)] hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(0,0,0,0.5)] transition-all duration-200 cursor-pointer"
        >
          <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#e6c173]/65 bg-[#0e241b]/35 text-[#f0d79c] group-hover:scale-105 transition-transform">
            {isOpen ? <MailOpen className="h-7 w-7" /> : <Mail className="h-7 w-7" />}
          </span>
          <span className="block font-display text-lg font-medium tracking-wide">
            {isOpen ? 'Fold Your Christmas Letter' : 'Open Your Christmas Letter'}
          </span>
        </button>

        {isOpen && (
          <article className="letter-reveal mt-5 rounded-2xl border-2 border-[#e6c173] bg-[#fdf6e9] px-7 py-9 sm:px-10 sm:py-10 text-left text-[#2f2318] leading-[1.85] shadow-[0_16px_40px_rgba(0,0,0,0.42)]">
            <h3 className="font-script text-[2.45rem] leading-tight text-[#7a1c28] mb-4">
              {letter.salutation}
            </h3>

            <div className="space-y-4 text-[0.98rem]">
              {letter.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-end gap-2 font-display text-[1.08rem] italic font-semibold text-[#7a1c28]">
              <span>{letter.signature}</span>
              <Heart className="h-4 w-4 fill-[#7a1c28] text-[#7a1c28]" />
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
