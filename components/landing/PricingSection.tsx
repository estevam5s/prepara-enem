'use client';

import Link from 'next/link';
import { Check, Star, Shield, Zap, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { PRICING_PLANS } from '@/constants/dashboard';
import { cn } from '@/lib/utils';

const accentRing = {
  muted: 'border-border hover:border-foreground/30',
  primary: 'border-primary/40 shadow-2xl-soft lg:scale-105',
  accent: 'border-accent/40 hover:shadow-2xl-soft',
};

const accentButton = {
  muted: 'bg-foreground text-background hover:scale-[1.02]',
  primary: 'bg-gradient-brand text-white shadow-lg-soft hover:scale-[1.03]',
  accent: 'bg-accent text-white hover:scale-[1.02]',
};

export function PricingSection() {
  return (
    <section id="precos" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.06), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(16,185,129,0.05), transparent 50%)',
        }}
        aria-hidden
      />
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            Preços
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Invista na sua{' '}
            <span className="text-gradient-brand">aprovação.</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-lg text-foreground-muted">
            Escolha o plano ideal para o seu momento. Cancele quando quiser, sem burocracia.
          </Reveal>
        </div>

        {/* Plans */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <div
                className={cn(
                  'group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-card p-7 transition-all duration-500 hover:-translate-y-1.5',
                  accentRing[plan.accent as keyof typeof accentRing]
                )}
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      plan.accent === 'primary'
                        ? 'radial-gradient(circle, rgba(37,99,235,0.20), transparent 70%)'
                        : plan.accent === 'accent'
                        ? 'radial-gradient(circle, rgba(16,185,129,0.18), transparent 70%)'
                        : 'radial-gradient(circle, rgba(0,0,0,0.06), transparent 70%)',
                  }}
                  aria-hidden
                />
                {plan.highlighted && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-gradient-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md-soft">
                    <Star className="h-3 w-3 fill-current" /> Popular
                  </span>
                )}
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="mt-2 text-sm text-foreground-muted">{plan.description}</p>
                </div>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-4xl font-extrabold text-foreground">{plan.price}</span>
                  <span className="mb-1 text-sm text-foreground-muted">{plan.period}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-foreground">
                      <span
                        className={cn(
                          'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full',
                          plan.accent === 'primary' ? 'bg-primary/10 text-primary' : plan.accent === 'accent' ? 'bg-accent/10 text-accent' : 'bg-foreground/10 text-foreground'
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={cn(
                    'group/btn mt-8 inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all active:scale-95',
                    accentButton[plan.accent as keyof typeof accentButton]
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Trust badges */}
        <Reveal delay={200} className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Shield, title: 'Garantia de 7 dias', desc: 'Reembolso integral sem perguntas' },
            { icon: Zap, title: 'Cancele quando quiser', desc: 'Sem fidelidade ou multa' },
            { icon: Star, title: '97% de satisfação', desc: 'Avaliação média dos nossos alunos' },
          ].map((b) => (
            <div key={b.title} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft transition-all hover:-translate-y-0.5 hover:border-primary/30">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{b.title}</p>
                <p className="text-xs text-foreground-muted">{b.desc}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
