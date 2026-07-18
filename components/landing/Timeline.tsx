'use client';

import { TIMELINE } from '@/constants/landing';
import { Reveal } from './Reveal';

export function Timeline() {
  return (
    <section id="como-funciona" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-mesh opacity-40" aria-hidden />
      <div className="container-premium relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            Como funciona
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Do clique à aprovação,
            <br />
            <span className="text-gradient-brand">em sete passos.</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-lg text-foreground-muted">
            Um caminho claro, guiado por IA, que transforma intenção em rotina de alto desempenho.
          </Reveal>
        </div>

        <div className="relative mx-auto mt-16 max-w-4xl">
          {/* Vertical line */}
          <div
            className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent md:left-1/2"
            aria-hidden
          />
          <div className="space-y-8">
            {TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <Reveal key={item.step} delay={i * 80}>
                  <div className={`relative flex items-start gap-6 md:gap-0 ${isLeft ? '' : 'md:flex-row-reverse'}`}>
                    {/* Dot */}
                    <div className="absolute left-5 top-2 z-10 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-gradient-brand ring-4 ring-background md:left-1/2">
                      <span className="absolute h-6 w-6 rounded-full bg-primary/20 animate-pulse-glow" aria-hidden />
                    </div>

                    {/* Spacer for md */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* Card */}
                    <div className={`ml-12 flex-1 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <article className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg-soft">
                        <div className="flex items-center gap-3">
                          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-white shadow-md-soft">
                            <item.icon className="h-5.5 w-5.5" />
                          </span>
                          <span className="font-display text-3xl font-extrabold text-foreground-subtle/30">
                            {item.step}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-foreground">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{item.description}</p>
                      </article>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
