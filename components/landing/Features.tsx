'use client';

import { FEATURES } from '@/constants/landing';
import { Reveal } from './Reveal';
import { cn } from '@/lib/utils';

const accentMap = {
  primary: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
  secondary: 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white',
  accent: 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white',
  highlight: 'bg-highlight/10 text-highlight group-hover:bg-highlight group-hover:text-white',
} as const;

export function Features() {
  return (
    <section id="recursos" className="relative py-24 md:py-32">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            Recursos
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Tudo que você precisa,
            <br />
            <span className="text-gradient-brand">nada que você não precise.</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-lg text-foreground-muted">
            Doze módulos que conversam entre si. Cada um resolve uma parte do caminho — juntos, formam um sistema completo de aprovação.
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl-soft">
                {/* Hover gradient */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)' }}
                  aria-hidden
                />
                <div
                  className={cn(
                    'grid h-12 w-12 place-items-center rounded-xl transition-all duration-500',
                    accentMap[f.accent as keyof typeof accentMap]
                  )}
                >
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{f.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
