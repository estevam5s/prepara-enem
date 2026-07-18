'use client';

import { Reveal } from './Reveal';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden py-24 md:py-32">
      <div className="container-premium">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-foreground px-6 py-16 text-center shadow-2xl-soft md:px-12 md:py-24">
            {/* Background layers */}
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37,99,235,0.45), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(16,185,129,0.30), transparent 50%), radial-gradient(ellipse 40% 30% at 10% 70%, rgba(14,165,233,0.25), transparent 50%)',
              }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
                maskImage: 'radial-gradient(ellipse 60% 50% at 50% 40%, black, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 40%, black, transparent 80%)',
              }}
              aria-hidden
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                Comece hoje
              </span>

              <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-5xl">
                Sua aprovação começa com
                <br />
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #60a5fa, #34d399)' }}>
                  um único passo.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base text-white/70 md:text-lg">
                Crie sua conta gratuita em 30 segundos e receba seu plano de estudos personalizado hoje mesmo. Sem cartão de crédito.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <a
                  href="#"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white px-7 py-4 text-base font-bold text-foreground shadow-lg-soft transition-transform hover:scale-[1.02] active:scale-95"
                >
                  <span className="relative z-10">Criar conta gratuita</span>
                  <ArrowRight className="relative z-10 h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#plataforma"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
                >
                  Explorar a plataforma
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Plano em 30 segundos
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Sem cartão de crédito
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Correção ilimitada
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
