import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  d: number;
  opacity: number;
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let flakes: Flake[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const targetCount = window.innerWidth < 640 ? 50 : 88;
      flakes = Array.from({ length: targetCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.8 + 1,
        d: Math.random() * 0.75 + 0.35,
        opacity: Math.random() * 0.45 + 0.4,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const f of flakes) {
        ctx.fillStyle = `rgba(255, 250, 240, ${f.opacity})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      drawFrame();
      for (const f of flakes) {
        f.y += f.d;
        f.x += Math.sin(f.y * 0.01) * 0.35;
        if (f.y > canvas.height + 6) {
          f.y = -6;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 6) f.x = -6;
        if (f.x < -6) f.x = canvas.width + 6;
      }
      animationFrameId = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);

    if (reducedMotion) {
      drawFrame();
    } else {
      animate();
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 h-full w-full pointer-events-none z-[1]"
    />
  );
}
