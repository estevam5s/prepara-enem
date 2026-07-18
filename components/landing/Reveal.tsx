'use client';

import { useEffect, useRef, type ReactNode, type ElementType } from 'react';
import { animate, set } from 'animejs';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  duration?: number;
  direction?: Direction;
  distance?: number;
  className?: string;
  once?: boolean;
  blur?: boolean;
}

const offset: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 24 },
  down: { x: 0, y: -24 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
  none: { x: 0, y: 0 },
};

export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  duration = 800,
  direction = 'up',
  distance,
  className,
  once = true,
  blur = false,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const initial = offset[direction];
    const dx = distance ?? initial.x;
    const dy = distance ?? initial.y;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
      return;
    }

    set(el, {
      opacity: 0,
      translateX: dx,
      translateY: dy,
      ...(blur ? { filter: 'blur(12px)' } : {}),
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(el, {
              opacity: 1,
              translateX: 0,
              translateY: 0,
              filter: 'blur(0px)',
              duration,
              delay,
              ease: 'out(1.07, .16, .3, 1)',
            });
            if (once) observer.disconnect();
          } else if (!once) {
            set(el, { opacity: 0, translateX: dx, translateY: dy, ...(blur ? { filter: 'blur(12px)' } : {}) });
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, duration, direction, distance, once, blur]);

  return (
    <Tag ref={ref as never} className={className} style={{ willChange: 'transform, opacity, filter' }}>
      {children}
    </Tag>
  );
}
