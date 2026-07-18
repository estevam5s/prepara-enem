'use client';

import Link from 'next/link';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Sparkles, GraduationCap, Target, Bot, BookOpen, NotebookPen, TrendingUp, Award } from 'lucide-react';

const STEPS = [
  { icon: GraduationCap, title: 'Crie sua conta', desc: 'Em 30 segundos você está dentro. Sem burocracia, sem cartão.' },
  { icon: Target, title: 'Defina seu objetivo', desc: 'Informe o curso, o peso por matéria e a meta de nota.' },
  { icon: Bot, title: 'Receba um plano personalizado', desc: 'Um cronograma inteligente é gerado na hora, adaptado ao seu nível.' },
  { icon: BookOpen, title: 'Estude diariamente', desc: 'Trilhas curtas e objetivas. Questões, flashcards e revisões no ritmo certo.' },
  { icon: NotebookPen, title: 'Corrija redações', desc: 'Envie redações e receba correção completa pelos critérios oficiais.' },
  { icon: TrendingUp, title: 'Acompanhe sua evolução', desc: 'Gráficos, metas e previsão de nota mostram onde você está.' },
  { icon: Award, title: 'Seja aprovado', desc: 'No dia da prova, você chega preparado, confiante e com histórico de evolução.' },
];

export default function ComoFuncionaPage() {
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
              Como funciona
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Do clique à aprovação,{' '}
              <span className="text-gradient-brand">em sete passos.</span>
            </h1>
            <p className="mt-5 text-lg text-foreground-muted">
              Um caminho claro, guiado por IA, que transforma intenção em rotina de alto desempenho.
            </p>
          </div>

          <div className="relative mx-auto mt-16 max-w-4xl">
            <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent md:left-1/2" aria-hidden />
            <div className="space-y-8">
              {STEPS.map((step, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div key={i} className={`relative flex items-start gap-6 md:gap-0 ${isLeft ? '' : 'md:flex-row-reverse'}`}>
                    <div className="absolute left-5 top-2 z-10 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-gradient-brand ring-4 ring-background md:left-1/2">
                      <span className="absolute h-6 w-6 rounded-full bg-primary/20 animate-pulse-glow" aria-hidden />
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                    <div className={`ml-12 flex-1 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <article className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg-soft">
                        <div className="flex items-center gap-3">
                          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-white shadow-md-soft">
                            <step.icon className="h-5 w-5" />
                          </span>
                          <span className="font-display text-3xl font-extrabold text-foreground-subtle/30">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-foreground">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{step.desc}</p>
                      </article>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card/60 p-8 text-center backdrop-blur-sm md:p-12">
              <h3 className="relative font-display text-2xl font-extrabold tracking-tight text-foreground">
                Comece o passo 1 agora
              </h3>
              <p className="relative mt-2 text-sm text-foreground-muted">
                Crie sua conta gratuita e receba seu plano personalizado por IA.
              </p>
              <Link
                href="/dashboard"
                className="group relative mt-6 inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]"
              >
                Criar conta gratuita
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
