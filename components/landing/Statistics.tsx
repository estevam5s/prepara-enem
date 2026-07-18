'use client';

import { STATS } from '@/constants/landing';
import { useCountUp } from '@/hooks/use-count-up';
import { useInView } from '@/hooks/use-in-view';

export function Statistics() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="relative py-20 md:py-28">
      <div className="container-premium">
        <div ref={ref} className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} active={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  active,
  index,
}: {
  stat: (typeof STATS)[number];
  active: boolean;
  index: number;
}) {
  const { value } = useCountUp({
    end: stat.value,
    duration: 2200,
    startOnMount: false,
  });
  const { value: animated } = useCountUp({
    end: stat.value,
    duration: 2200 + index * 200,
    startOnMount: active,
  });

  return (
    <div
      className="group relative rounded-2xl border border-border/60 bg-card p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg-soft"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <p className="font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
        <span className="text-gradient-brand">
          {formatNumber(active ? animated : value)}
        </span>
        <span className="text-gradient-brand">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">{stat.label}</p>
      <p className="mt-1 text-xs text-foreground-muted">{stat.description}</p>
    </div>
  );
}

function formatNumber(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`.replace('.0M', 'M');
  if (n >= 1_000) return `${Math.round(n / 1000)}K`;
  return n.toString();
}
