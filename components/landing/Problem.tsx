'use client';

import { PROBLEMS, SOLUTIONS } from '@/constants/landing';
import { Reveal } from './Reveal';
import { ArrowDown } from 'lucide-react';

export function Problem() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-mesh opacity-60" aria-hidden />
      <div className="container-premium relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            O problema
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Estudar para o ENEM é difícil.
            <br />
            <span className="text-foreground-muted">Estudar sem método é impossível.</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-lg text-foreground-muted">
            A maioria dos estudantes trava em algum desses quatro ciclos — e não consegue sair deles sozinha.
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group h-full rounded-2xl border border-border/60 bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-error/30 hover:shadow-lg-soft">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-error/10 text-error">
                  <p.icon className="h-5.5 w-5.5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{p.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Arrow */}
        <Reveal className="mt-14 flex justify-center" delay={200}>
          <div className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-primary shadow-sm-soft">
            <ArrowDown className="h-5 w-5 animate-float" />
          </div>
        </Reveal>

        {/* Solutions */}
        <div className="mx-auto mt-14 max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            A solução
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Um método guiado por IA,
            <br />
            <span className="text-gradient-brand">do diagnóstico à aprovação.</span>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <article className="group h-full rounded-2xl border border-border/60 bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg-soft">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-white shadow-md-soft">
                  <s.icon className="h-5.5 w-5.5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{s.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
