'use client';

import { ESSAY_COMPETENCES } from '@/constants/landing';
import { Reveal } from './Reveal';
import {
  Bot,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  TrendingUp,
  History,
} from 'lucide-react';

export function EssayAI() {
  return (
    <section id="correcao-ia" className="relative overflow-hidden py-24 md:py-32">
      {/* Dark premium backdrop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background-subtle to-background" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.20), transparent 70%)' }}
        aria-hidden
      />

      <div className="container-premium relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            <Bot className="h-3.5 w-3.5" />
            Correção de Redação com IA
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Sua redação corrigida
            <br />
            <span className="text-gradient-brand">como um corretor faria.</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-lg text-foreground-muted">
            A IA lê sua redação, avalia pelos 5 critérios oficiais do ENEM e devolve nota, erros destacados, sugestões de argumentação e proposta de intervenção — em segundos.
          </Reveal>
        </div>

        <div className="mt-16 grid items-start gap-6 lg:grid-cols-12">
          {/* Essay preview */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/60 bg-card/95 shadow-2xl-soft backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-brand text-white">
                    <Bot className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">Correção IA · Redação #42</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-semibold text-accent">
                  <Sparkles className="h-3 w-3" /> análise concluída
                </span>
              </div>

              <div className="space-y-2 p-5">
                {ESSAY_PARAGRAPHS.map((p, i) => (
                  <p
                    key={i}
                    className={`rounded-lg px-3 py-2 text-sm leading-relaxed ${
                      p.highlight
                        ? 'bg-highlight/10 text-foreground ring-1 ring-highlight/30'
                        : 'text-foreground-muted'
                    }`}
                  >
                    {p.text}
                    {p.tag && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        {p.tag}
                      </span>
                    )}
                  </p>
                ))}
              </div>

              {/* Inline feedback */}
              <div className="grid gap-3 border-t border-border/70 p-5 sm:grid-cols-3">
                <FeedbackItem
                  icon={CheckCircle2}
                  tone="accent"
                  title="Coesão"
                  text="Conectivos bem empregados entre parágrafos."
                />
                <FeedbackItem
                  icon={AlertTriangle}
                  tone="highlight"
                  title="Argumentação"
                  text="Amplie o repertório sociocultural no 3º parágrafo."
                />
                <FeedbackItem
                  icon={Lightbulb}
                  tone="primary"
                  title="Proposta"
                  text="Detalhe o agente e o meio de intervenção."
                />
              </div>
            </div>
          </Reveal>

          {/* Score + competencies */}
          <Reveal delay={200} className="lg:col-span-5">
            <div className="space-y-5">
              {/* Final score */}
              <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-lg-soft">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-2xl"
                  style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.25), transparent 70%)' }}
                  aria-hidden
                />
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">Nota final</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="font-display text-6xl font-extrabold text-gradient-brand">940</span>
                  <span className="mb-2 text-sm font-semibold text-foreground-muted">/ 1000</span>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  <TrendingUp className="h-3.5 w-3.5" /> +120 pontos vs. redação #41
                </div>
              </div>

              {/* Competencies */}
              <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-lg-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  Nota por competência
                </p>
                <div className="mt-4 space-y-3">
                  {ESSAY_COMPETENCES.map((c) => (
                    <div key={c.name}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-foreground">{c.name}</span>
                        <span className="font-mono text-xs font-semibold text-foreground">
                          {c.score}/{c.max}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-gradient-brand transition-all duration-700"
                          style={{ width: `${(c.score / c.max) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* History */}
              <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-lg-soft">
                <div className="flex items-center gap-2">
                  <History className="h-4 w-4 text-primary" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                    Evolução histórica
                  </p>
                </div>
                <div className="mt-3 flex h-20 items-end gap-1.5">
                  {[560, 620, 680, 720, 780, 820, 880, 940].map((h, i) => (
                    <div key={i} className="flex-1">
                      <div
                        className="w-full rounded-md bg-gradient-to-t from-primary/40 to-primary"
                        style={{ height: `${(h / 1000) * 100}%` }}
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-foreground-muted">Últimas 8 redações · +380 pontos</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom CTA strip */}
        <Reveal delay={120} className="mt-12">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <p className="text-sm font-semibold text-foreground">
                Correção ilimitada incluída em todos os planos.
              </p>
            </div>
            <a
              href="#cta"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
            >
              Corrigir minha primeira redação
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const ESSAY_PARAGRAPHS: { text: string; highlight?: boolean; tag?: string }[] = [
  { text: 'No contexto contemporâneo, a democratização do acesso à tecnologia configura-se como desafio urgente a ser enfrentado pelo Estado brasileiro.' },
  { text: 'Sob essa ótica, é imperativo reconhecer que a exclusão digital perpetua desigualdades históricas e inviabiliza o exercício pleno da cidadania.', highlight: true, tag: 'Repertório' },
  { text: 'Ademais, segundo Bernardo Toro, a educação é o vetor mais eficaz de transformação social, o que reforça a centralidade da alfabetização digital nas escolas públicas.' },
  { text: 'Diante do exposto, é dever do Estado, por meio do MEC, implementar programas de inclusão digital nas escolas, com fiscalização do TCU, para garantir o direito de todos ao conhecimento.' },
];

function FeedbackItem({
  icon: Icon,
  tone,
  title,
  text,
}: {
  icon: typeof CheckCircle2;
  tone: 'accent' | 'highlight' | 'primary';
  title: string;
  text: string;
}) {
  const toneClass = {
    accent: 'bg-accent/10 text-accent',
    highlight: 'bg-highlight/10 text-highlight',
    primary: 'bg-primary/10 text-primary',
  }[tone];
  return (
    <div className="rounded-xl border border-border/60 bg-background-subtle p-3">
      <div className={`grid h-7 w-7 place-items-center rounded-lg ${toneClass}`}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="mt-2 text-xs font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-[11px] leading-relaxed text-foreground-muted">{text}</p>
    </div>
  );
}
