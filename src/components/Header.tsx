import { SlidersHorizontal } from 'lucide-react';

interface HeaderProps {
  onOpenPersonalize: () => void;
}

export function Header({ onOpenPersonalize }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 pt-5 bg-gradient-to-b from-[#091711]/90 via-[#091711]/65 to-transparent backdrop-blur-[6px]">
      <div className="mx-auto flex h-12 max-w-[1040px] items-center justify-between gap-8 px-5 sm:px-8 border-b border-[#e6c173]/15">
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#e6c173] whitespace-nowrap shrink-0 hover:text-[#f0d79c] transition-colors"
        >
          Christmas 2026
        </a>

        <nav
          aria-label="Gift sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#d8ccb8]"
        >
          <a
            href="#song"
            className="whitespace-nowrap shrink-0 hover:text-[#fdf6e9] hover:underline underline-offset-4 decoration-[#e6c173]/70 transition-colors"
          >
            Our Song
          </a>
          <a
            href="#memories"
            className="whitespace-nowrap shrink-0 hover:text-[#fdf6e9] hover:underline underline-offset-4 decoration-[#e6c173]/70 transition-colors"
          >
            Memories
          </a>
          <a
            href="#letter"
            className="whitespace-nowrap shrink-0 hover:text-[#fdf6e9] hover:underline underline-offset-4 decoration-[#e6c173]/70 transition-colors"
          >
            Love Letter
          </a>
          <a
            href="#coupons"
            className="whitespace-nowrap shrink-0 hover:text-[#fdf6e9] hover:underline underline-offset-4 decoration-[#e6c173]/70 transition-colors"
          >
            Coupons
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenPersonalize}
          className="inline-flex items-center gap-2 rounded-full border border-[#e6c173]/55 bg-[#163327]/75 px-4 py-1.5 text-xs font-medium text-[#fdf6e9] whitespace-nowrap shrink-0 hover:bg-[#7a1c28] hover:border-[#e6c173] transition-colors cursor-pointer min-h-[36px]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#e6c173]" />
          <span>Personalize</span>
        </button>
      </div>
    </header>
  );
}
