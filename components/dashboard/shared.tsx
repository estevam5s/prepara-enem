'use client';

import React from 'react';
import { animate, stagger } from 'animejs';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-foreground-muted">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  tone?: 'primary' | 'accent' | 'highlight' | 'secondary';
  className?: string;
}

const toneMap = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  highlight: 'bg-highlight/10 text-highlight',
  secondary: 'bg-secondary/10 text-secondary',
};

export function StatCard({ icon: Icon, label, value, trend, trendUp, tone = 'primary', className }: StatCardProps) {
  return (
    <div className={cn('group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg-soft', className)}>
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.15), transparent 70%)' }}
        aria-hidden
      />
      <div className="flex items-center justify-between">
        <div className={cn('grid h-11 w-11 place-items-center rounded-xl', toneMap[tone])}>
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold', trendUp ? 'bg-accent/10 text-accent' : 'bg-error/10 text-error')}>
            {trendUp ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-2xl font-extrabold text-foreground">{value}</p>
      <p className="mt-1 text-xs font-medium text-foreground-muted">{label}</p>
    </div>
  );
}

/**
 * Container that staggers its children into view on mount using anime.js.
 */
export function StaggerGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const items = el.querySelectorAll<HTMLElement>('[data-stagger]');
    if (items.length === 0) return;
    import('animejs').then((m) => {
      m.animate(items, {
        opacity: [0, 1],
        translateY: [20, 0],
        scale: [0.98, 1],
        duration: 700,
        delay: m.stagger(80),
        ease: 'out(1.07, .16, .3, 1)',
      });
    });
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div data-stagger className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}

/**
 * Hook that animates an element when it scrolls into view.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = React.useRef<T | null>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    import('animejs').then((m) => {
      m.set(el, { opacity: 0, translateY: 24 });
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              m.animate(el, {
                opacity: 1,
                translateY: 0,
                duration: 800,
                ease: 'out(1.07, .16, .3, 1)',
              });
              obs.disconnect();
            }
          });
        },
        { threshold: 0.15 }
      );
      obs.observe(el);
    });
  }, []);
  return ref;
}
