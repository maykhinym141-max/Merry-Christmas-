import { Gift } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  onOpenGift: () => void;
}

export function Hero({ title, subtitle, onOpenGift }: HeroProps) {
  return (
    <section
      id="top"
      className="relative z-[2] mx-auto flex min-h-screen max-w-[1000px] flex-col items-center justify-center px-5 pt-28 pb-16 text-center"
    >
      <div className="snowman-bob mb-5 w-[148px] sm:w-[164px] drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)]">
        <svg
          viewBox="0 0 150 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Cute waving snowman wearing a burgundy beanie and scarf"
          className="h-auto w-full"
        >
          {/* Left Arm */}
          <path
            d="M44 104 L18 88 M24 92 L16 80"
            stroke="#5c3a21"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Waving Right Arm */}
          <g className="snowman-wave-arm">
            <path
              d="M106 104 L134 80 M126 87 L136 86"
              stroke="#5c3a21"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
          {/* Soft ground shadow */}
          <ellipse cx="75" cy="171" rx="32" ry="5" fill="rgba(9,23,17,0.45)" />
          {/* Body */}
          <circle cx="75" cy="136" r="36" fill="#fdf6e9" stroke="#e5d8c5" strokeWidth="2" />
          <circle cx="75" cy="100" r="28" fill="#fdf6e9" stroke="#e5d8c5" strokeWidth="2" />
          {/* Buttons */}
          <circle cx="75" cy="98" r="3.5" fill="#2b2118" />
          <circle cx="75" cy="112" r="3.5" fill="#2b2118" />
          <circle cx="75" cy="130" r="3.5" fill="#2b2118" />
          {/* Head */}
          <circle cx="75" cy="60" r="22" fill="#fdf6e9" stroke="#e5d8c5" strokeWidth="2" />
          {/* Rosy Cheeks */}
          <circle cx="64" cy="64" r="4" fill="#f29b9b" opacity="0.65" />
          <circle cx="86" cy="64" r="4" fill="#f29b9b" opacity="0.65" />
          {/* Eyes */}
          <circle cx="67" cy="56" r="2.8" fill="#2b2118" />
          <circle cx="83" cy="56" r="2.8" fill="#2b2118" />
          {/* Carrot Nose */}
          <path d="M75 60 L90 63 L75 66 Z" fill="#e67e22" />
          {/* Smile */}
          <path
            d="M68 69 Q75 74 82 69"
            stroke="#2b2118"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Scarf */}
          <path d="M54 78 Q75 86 96 78" stroke="#9e2a39" strokeWidth="10" strokeLinecap="round" />
          <path d="M88 80 L92 108" stroke="#9e2a39" strokeWidth="9" strokeLinecap="round" />
          <path
            d="M88 80 L92 108"
            stroke="#e6c173"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
          {/* Beanie */}
          <path d="M54 48 C54 24, 96 24, 96 48 Z" fill="#7a1c28" />
          <rect x="52" y="42" width="46" height="9" rx="4.5" fill="#e6c173" />
          <circle cx="75" cy="24" r="7" fill="#fdf6e9" />
        </svg>
      </div>

      <h1
        className="font-script text-[#e6c173] leading-[1.15] mb-4 max-w-3xl"
        style={{
          fontSize: 'clamp(3.2rem, 7.5vw, 5.4rem)',
          textShadow: '0 0 26px rgba(230, 193, 115, 0.32)',
        }}
      >
        {title}
      </h1>

      <p className="text-[1.02rem] sm:text-[1.08rem] leading-[1.75] text-[#d8ccb8] max-w-[540px] mb-9">
        {subtitle}
      </p>

      <a
        href="#song"
        onClick={(e) => {
          e.preventDefault();
          onOpenGift();
        }}
        className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[#e6c173] bg-gradient-to-br from-[#7a1c28] to-[#9e2a39] px-8 py-3.5 text-[0.98rem] font-medium text-[#fdf6e9] shadow-[0_0_22px_rgba(230,193,115,0.3)] hover:shadow-[0_0_32px_rgba(230,193,115,0.52)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
      >
        <span>Open Your Gift</span>
        <Gift className="h-4.5 w-4.5 text-[#f0d79c]" />
      </a>
    </section>
  );
}
