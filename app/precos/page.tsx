'use client';

import React from 'react';
import Link from 'next/link';
import { Check, Sparkles, ArrowRight, Star, Shield, Zap } from 'lucide-react';
import { PRICING_PLANS, FAQ_PRICING } from '@/constants/dashboard';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

const accentRing = {
  muted: 'border-border hover:border-foreground/30',
  primary: 'border-primary/40 shadow-2xl-soft scale-[1.02] lg:scale-105',
  accent: 'border-accent/40 hover:shadow-2xl-soft',
};

const accentButton = {
  muted: 'bg-foreground text-background hover:scale-[1.02]',
  primary: 'bg-gradient-brand text-white shadow-lg-soft hover:scale-[1.03]',
  accent: 'bg-accent text-white hover:scale-[1.02]',
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="relative pt-32 pb-24">
        {/* Background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(37,99,235,0.10), transparent 60%), radial-gradient(ellipse 60% 40% at 80% 20%, rgba(16,185,129,0.08), transparent 55%)',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-40" aria-hidden />

        <div className="container-premium">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Planos
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Invista na sua{' '}
              <span className="text-gradient-brand">aprovação.</span>
            </h1>
            <p className="mt-5 text-lg text-foreground-muted">
              Escolha o plano ideal para o seu momento. Cancele quando quiser, sem burocracia.
            </p>

            {/* Billing toggle (visual) */}
            <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm-soft">
              <button className="rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold text-background">
                Mensal
              </button>
              <button className="rounded-full px-4 py-1.5 text-xs font-semibold text-foreground-muted transition-colors hover:text-foreground">
                Anual <span className="text-accent">-20%</span>
              </button>
            </div>
          </div>

          {/* Plans */}
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan, i) => (
              <div
                key={plan.name}
                className={cn(
                  'group relative flex flex-col overflow-hidden rounded-2xl border-2 bg-card p-7 transition-all duration-500 hover:-translate-y-1.5',
                  accentRing[plan.accent as keyof typeof accentRing]
                )}
              >
                {/* Hover glow */}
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
                  href="#cta"
                  className={cn(
                    'group/btn mt-8 inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all active:scale-95',
                    accentButton[plan.accent as keyof typeof accentButton]
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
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
          </div>

          {/* FAQ */}
          <div className="mx-auto mt-20 max-w-3xl">
            <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-foreground">
              Perguntas <span className="text-gradient-brand">frequentes</span>
            </h2>
            <Accordion type="single" collapsible className="mt-8 space-y-3">
              {FAQ_PRICING.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="overflow-hidden rounded-2xl border border-border/60 bg-card px-5 shadow-sm-soft transition-colors data-[state=open]:border-primary/30"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-foreground-muted">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* CTA */}
          <div className="mt-20 text-center">
            <Link
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-xl bg-foreground px-7 py-4 text-base font-bold text-background shadow-lg-soft transition-transform hover:scale-[1.02]"
            >
              Começar agora
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 text-sm text-foreground-muted">Sem cartão de crédito · Plano gratuito disponível</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
