'use client';

import React from 'react';
import { animate, stagger } from 'animejs';

type AnimationNum = 1 | 2 | 3 | 4 | 5 | 6 | 7;

interface TimelineAnimationProps {
  children?: React.ReactNode;
  timelineRef: React.RefObject<HTMLDivElement>;
  animationNum: AnimationNum;
  className?: string;
  as?: React.ElementType;
  src?: string;
  alt?: string;
}

/**
 * Animates on page load (staggered entrance) and on scroll (parallax / fade).
 * Uses anime.js v4. animationNum controls the load animation variant.
 */
export function TimelineAnimation({
  children,
  timelineRef,
  animationNum,
  className,
  as: Tag = 'div',
  src,
  alt,
}: TimelineAnimationProps) {
  const ref = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // ---- Load animation (staggered entrance) ----
    const loadVariants: Record<AnimationNum, Parameters<typeof animate>[1]> = {
      1: { opacity: [0, 1], translateY: [-20, 0], duration: 900, ease: 'out(1.07, .16, .3, 1)' },
      2: { opacity: [0, 1], translateY: [40, 0], duration: 1100, ease: 'out(1.07, .16, .3, 1)' },
      3: { opacity: [0, 1], translateY: [24, 0], duration: 1000, ease: 'out(1.07, .16, .3, 1)' },
      4: { opacity: [0, 1], translateY: [16, 0], scale: [0.96, 1], duration: 800, ease: 'out(1.07, .16, .3, 1)' },
      5: { opacity: [0, 1], translateY: [16, 0], scale: [0.96, 1], duration: 800, ease: 'out(1.07, .16, .3, 1)' },
      6: { opacity: [0, 1], translateY: [60, 0], scale: [0.98, 1], duration: 1200, ease: 'out(1.07, .16, .3, 1)' },
      7: { opacity: [0, 1], translateY: [40, 0], scale: [1.02, 1], duration: 1100, ease: 'out(1.07, .16, .3, 1)' },
    };

    // Stagger by animationNum so entrance cascades
    const delayByNum: Record<AnimationNum, number> = {
      1: 100,
      2: 250,
      3: 400,
      4: 550,
      5: 600,
      6: 700,
      7: 900,
    };

    animate(el, {
      ...loadVariants[animationNum],
      delay: delayByNum[animationNum],
    });

    // ---- Scroll animation (parallax translateY + subtle fade) ----
    let scrollAnim: ReturnType<typeof animate> | undefined;
    const onScroll = () => {
      const root = timelineRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const viewportH = window.innerHeight;
      // progress: 0 at bottom of viewport, 1 at top
      const progress = Math.max(0, Math.min(1, 1 - (rect.top + rect.height) / (viewportH + rect.height)));
      const parallax = (animationNum % 2 === 0 ? -1 : 1) * progress * 18;
      const opacity = Math.max(0.4, 1 - progress * 0.5);
      animate(el, {
        translateY: parallax,
        opacity,
        duration: 400,
        ease: 'out(1.07, .16, .3, 1)',
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      scrollAnim?.pause?.();
    };
  }, [animationNum, timelineRef]);

  const props: Record<string, unknown> = { ref, className };
  if (src !== undefined) props.src = src;
  if (alt !== undefined) props.alt = alt;

  return React.createElement(Tag, props, children);
}
