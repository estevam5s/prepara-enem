'use client';

import { useState } from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Sparkles, CheckCircle2, Clock, Trophy, Target, Bot } from 'lucide-react';

export default function SimuladoGratuitoPage() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const QUESTIONS = [
    {
      enunciado: 'Uma função f(x) = ax² + bx + c tem vértice em (2, -8) e raízes reais distintas. Qual o valor de a + b + c?',
      options: ['-12', '-8', '-4', '0'],
      correct: 1,
    },
    {
      enunciado: 'No cruzamento entre indivíduos heterozigotos AaBb, qual a proporção fenotípica esperada?',
      options: ['9:3:3:1', '3:1', '1:2:1', '1:1'],
      correct: 0,
    },
    {
      enunciado: 'Qual medida do governo Vargas marcou o início da industrialização por substituição de importações?',
      options: ['Criação da CSN', 'Plano de Metas', 'Lei de Imigração', 'Abolição da escravidão'],
      correct: 0,
    },
  ];

  const total = QUESTIONS.length;
  const score = Object.entries(answers).filter(([i, v]) => QUESTIONS[Number(i)].correct === Number(v)).length;
  const finished = started && current >= total;

  return (
    <>
      <Navbar />
      <main className="relative pt-32 pb-24">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(37,99,235,0.10), transparent 60%), radial-gradient(ellipse 60% 40% at 80% 20%, rgba(16,185,129,0.08), transparent 55%)',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-30" aria-hidden />

        <div className="container-premium">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Simulado gratuito
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Teste a PreparaAI{' '}
              <span className="text-gradient-brand">sem cadastro.</span>
            </h1>
            <p className="mt-5 text-lg text-foreground-muted">
              3 questões reais no formato ENEM, com correção automática e explicação. Sem login, sem cartão.
            </p>
          </div>

          {/* Benefits */}
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            {[
              { icon: Clock, title: '3 minutos', desc: 'Simulado curto e direto' },
              { icon: CheckCircle2, title: 'Correção automática', desc: 'Resultado na hora' },
              { icon: Bot, title: 'Explicação por IA', desc: 'Aprenda com cada erro' },
            ].map((b) => (
              <div key={b.title} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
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

          {/* Simulado card */}
          <div className="mx-auto mt-12 max-w-2xl">
            <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 shadow-lg-soft md:p-10">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.20), transparent 70%)' }}
                aria-hidden
              />

              {!started && (
                <div className="relative text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand text-white shadow-md-soft">
                    <Target className="h-8 w-8" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-extrabold text-foreground">Pronto para começar?</h2>
                  <p className="mt-2 text-sm text-foreground-muted">
                    Você verá 3 questões de Matemática, Biologia e História. Boa sorte!
                  </p>
                  <button
                    onClick={() => setStarted(true)}
                    className="group mt-6 inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02] active:scale-95"
                  >
                    Iniciar simulado
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              )}

              {started && !finished && (
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                      Questão {current + 1} de {total}
                    </span>
                    <div className="h-1.5 w-32 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-brand transition-all duration-500"
                        style={{ width: `${(current / total) * 100}%` }}
                      />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-foreground">
                    {QUESTIONS[current].enunciado}
                  </h3>

                  <div className="mt-6 space-y-2.5">
                    {QUESTIONS[current].options.map((opt, i) => {
                      const selected = answers[current] === String(i);
                      return (
                        <button
                          key={i}
                          onClick={() => setAnswers((a) => ({ ...a, [current]: String(i) }))}
                          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                            selected
                              ? 'border-primary/40 bg-primary/5 text-primary ring-2 ring-primary/20'
                              : 'border-border bg-background-subtle text-foreground-muted hover:border-primary/30 hover:text-foreground'
                          }`}
                        >
                          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold ${
                            selected ? 'border-primary text-primary' : 'border-border text-foreground-subtle'
                          }`}>
                            {String.fromCharCode(65 + i)}
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrent((c) => c + 1)}
                    disabled={answers[current] === undefined}
                    className="group mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md-soft transition-all hover:scale-[1.01] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                  >
                    {current + 1 < total ? 'Próxima questão' : 'Ver resultado'}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              )}

              {finished && (
                <div className="relative text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand text-white shadow-md-soft">
                    <Trophy className="h-8 w-8" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-extrabold text-foreground">Simulado concluído!</h2>
                  <p className="mt-2 text-sm text-foreground-muted">Veja seu desempenho:</p>

                  <div className="mt-6 inline-flex items-end gap-2">
                    <span className="font-display text-5xl font-extrabold text-gradient-brand">{score}</span>
                    <span className="mb-1.5 text-lg font-semibold text-foreground-muted">/ {total}</span>
                  </div>

                  <div className="mt-6 space-y-2 text-left">
                    {QUESTIONS.map((q, i) => {
                      const correct = answers[i] !== undefined && Number(answers[i]) === q.correct;
                      return (
                        <div
                          key={i}
                          className={`flex items-start gap-3 rounded-xl border p-3 text-sm ${
                            correct ? 'border-accent/30 bg-accent/5 text-accent' : 'border-error/30 bg-error/5 text-error'
                          }`}
                        >
                          {correct ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <span className="text-lg">✕</span>}
                          <span className="leading-relaxed">{q.enunciado}</span>
                        </div>
                      );
                    })}
                  </div>

                  <a
                    href="/dashboard"
                    className="group mt-6 inline-flex items-center gap-1.5 rounded-xl bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-md-soft transition-transform hover:scale-[1.02]"
                  >
                    Continuar na plataforma
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
