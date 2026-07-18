'use client';

import Link from 'next/link';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Sparkles, Bot, CheckCircle2, AlertTriangle, Lightbulb, TrendingUp, History } from 'lucide-react';

const FEATURES = [
  { icon: Bot, title: 'Correção em segundos', desc: 'A IA lê sua redação e devolve nota em menos de 10 segundos.' },
  { icon: CheckCircle2, title: '5 competências oficiais', desc: 'Avaliação pelos critérios reais do ENEM, nota por competência.' },
  { icon: AlertTriangle, title: 'Erros destacados', desc: 'Erros gramaticais e de coesão marcclados no texto.' },
  { icon: Lightbulb, title: 'Sugestões detalhadas', desc: 'Melhoria de argumentação, repertório e proposta de intervenção.' },
  { icon: TrendingUp, title: 'Evolução histórica', desc: 'Compare redações e veja sua evolução ao longo do tempo.' },
  { icon: History, title: 'Relatórios completos', desc: 'Relatórios exportáveis com todo o histórico de correções.' },
];

export default function CorrecaoIaPage() {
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
              <Bot className="h-3.5 w-3.5" />
              Correção IA
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Sua redação corrigida{' '}
              <span className="text-gradient-brand">como um corretor faria.</span>
            </h1>
            <p className="mt-5 text-lg text-foreground-muted">
              A IA lê sua redação, avalia pelos 5 critérios oficiais do ENEM e devolve nota, erros destacados e sugestões detalhadas — em segundos.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-md-soft">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card/60 p-8 text-center backdrop-blur-sm md:p-12">
              <h3 className="relative font-display text-2xl font-extrabold tracking-tight text-foreground">
                Correção ilimitada em todos os planos
              </h3>
              <p className="relative mt-2 text-sm text-foreground-muted">
                Comece agora e corrija sua primeira redação gratuitamente.
              </p>
              <Link
                href="/dashboard/redacao"
                className="group relative mt-6 inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]"
              >
                Corrigir minha redação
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
