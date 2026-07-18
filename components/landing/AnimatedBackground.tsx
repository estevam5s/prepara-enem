'use client';

import { useEffect, useRef } from 'react';

interface AnimatedBackgroundProps {
  variant?: 'mesh' | 'grid' | 'aurora' | 'dots';
  className?: string;
}

/**
 * Background premium com gradientes animados e blobs flutuantes.
 * Usa apenas CSS + anime.js leve para manter performance.
 */
export function AnimatedBackground({ variant = 'mesh', className = '' }: AnimatedBackgroundProps) {
  const blob1 = useRef<HTMLDivElement | null>(null);
  const blob2 = useRef<HTMLDivElement | null>(null);
  const blob3 = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    let cleanup = () => {};
    import('animejs').then((m) => {
      const animate = m.animate;
      if (blob1.current) {
        animate(blob1.current, {
          translateX: [0, 40, -20, 0],
          translateY: [0, -30, 20, 0],
          scale: [1, 1.08, 0.96, 1],
          duration: 18000,
          ease: 'inOutSine',
          loop: true,
        });
      }
      if (blob2.current) {
        animate(blob2.current, {
          translateX: [0, -50, 30, 0],
          translateY: [0, 40, -20, 0],
          scale: [1, 0.92, 1.1, 1],
          duration: 22000,
          ease: 'inOutSine',
          loop: true,
        });
      }
      if (blob3.current) {
        animate(blob3.current, {
          translateX: [0, 30, -40, 0],
          translateY: [0, -20, -30, 0],
          scale: [1, 1.05, 0.95, 1],
          duration: 26000,
          ease: 'inOutSine',
          loop: true,
        });
      }
    });
    return cleanup;
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {variant === 'mesh' && (
        <>
          <div
            ref={blob1}
            className="absolute -top-32 -left-24 h-[40rem] w-[40rem] rounded-full opacity-50 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)' }}
          />
          <div
            ref={blob2}
            className="absolute top-1/3 -right-32 h-[36rem] w-[36rem] rounded-full opacity-50 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.16), transparent 70%)' }}
          />
          <div
            ref={blob3}
            className="absolute bottom-0 left-1/3 h-[32rem] w-[32rem] rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.14), transparent 70%)' }}
          />
        </>
      )}
      {variant === 'grid' && <div className="absolute inset-0 bg-grid bg-grid-fade opacity-60" />}
      {variant === 'dots' && <div className="absolute inset-0 bg-dots opacity-50" />}
      {variant === 'aurora' && (
        <div className="absolute inset-0 bg-hero">
          <div
            ref={blob1}
            className="absolute top-0 left-1/4 h-[30rem] w-[30rem] rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.22), transparent 70%)' }}
          />
          <div
            ref={blob2}
            className="absolute bottom-0 right-1/4 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.18), transparent 70%)' }}
          />
        </div>
      )}
    </div>
  );
}
