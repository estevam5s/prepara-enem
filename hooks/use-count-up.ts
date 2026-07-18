'use client';

import { useEffect, useState } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  start?: number;
  startOnMount?: boolean;
}

/**
 * Anima um número de `start` até `end` usando requestAnimationFrame.
 */
export function useCountUp({ end, duration = 2000, start = 0, startOnMount = true }: UseCountUpOptions) {
  const [value, setValue] = useState(start);
  const [active, setActive] = useState(startOnMount);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(start + (end - start) * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, end, start, duration]);

  return { value, start: () => setActive(true) };
}
