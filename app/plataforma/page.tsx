'use client';

import Link from 'next/link';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Sparkles, CalendarRange, ListChecks, ClipboardList, Trophy, Bot, Gauge } from 'lucide-react';

const MODULES = [
  { icon: Gauge, title: 'Dashboard', desc: 'Visão geral do seu desempenho, metas e sequência de estudos.' },
  { icon: CalendarRange, title: 'Cronograma Inteligente', desc: 'Plano adaptativo gerado por IA, ajustado todos os dias.' },
  { icon: ListChecks, title: 'Banco de Questões', desc: '1M+ questões reais com resolução comentada e filtros.' },
  { icon: ClipboardList, title: 'Simulados', desc: 'Formato real do ENEM, cronometrado e corrigido automaticamente.' },
  { icon: Bot, title: 'Correção de Redação IA', desc: 'Nota por competência em segundos, com sugestões detalhadas.' },
  { icon: Trophy, title: 'Ranking', desc: 'Compare seu desempenho com estudantes de todo o Brasil.' },
];

export default function PlataformaPage() {
  return (
    <>
      <Navbar />
      <main className="relative pt-32 pb-24">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(37,99,235,0.08), transparent 60%), radial-gradient(ellipse 60% 40% at 80% 20%, rgba(16,185,129,0.06), transparent 55%)',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-30" aria-hidden />

        <div className="container-premium">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Plataforma
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Um software de verdade,{' '}
              <span className="text-gradient-brand">não um PDF bonito.</span>
            </h1>
            <p className="mt-5 text-lg text-foreground-muted">
              Cada módulo foi desenhado como produto. Navegue por um sistema completo de preparação para o ENEM.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl-soft"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)' }}
                  aria-hidden
                />
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-md-soft">
                  <m.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{m.desc}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card/60 p-8 text-center backdrop-blur-sm md:p-12">
              <h3 className="relative font-display text-2xl font-extrabold tracking-tight text-foreground">
                Explore a plataforma por dentro
              </h3>
              <p className="relative mt-2 text-sm text-foreground-muted">
                Crie sua conta gratuita e acesse todos os módulos em 30 segundos.
              </p>
              <Link
                href="/dashboard"
                className="group relative mt-6 inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]"
              >
                Acessar dashboard
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
