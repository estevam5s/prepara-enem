'use client';

import { UNIVERSITIES } from '@/constants/landing';
import { Reveal } from './Reveal';

export function LogoCloud() {
  return (
    <section className="relative border-y border-border/60 bg-background-subtle py-12">
      <div className="container-premium">
        <Reveal as="p" className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-foreground-subtle">
          Estudantes aprovados nas principais universidades do Brasil
        </Reveal>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {UNIVERSITIES.map((u) => (
            <Reveal key={u} delay={60}>
              <span className="font-display text-xl font-bold tracking-tight text-foreground-muted/70 transition-colors hover:text-foreground">
                {u}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
