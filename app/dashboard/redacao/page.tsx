'use client';

import React from 'react';
import { PageHeader, StaggerGroup, StaggerItem } from '@/components/dashboard/shared';
import { Bot, Sparkles, TrendingUp, History, Send, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';

const COMPETENCES = [
  { name: 'C1 — Domínio da norma padrão', score: 160, max: 200 },
  { name: 'C2 — Compreensão da proposta', score: 180, max: 200 },
  { name: 'C3 — Argumentação', score: 140, max: 200 },
  { name: 'C4 — Coesão', score: 200, max: 200 },
  { name: 'C5 — Proposta de intervenção', score: 200, max: 200 },
];

const PARAGRAPHS = [
  { text: 'No contexto contemporâneo, a democratização do acesso à tecnologia configura-se como desafio urgente a ser enfrentado pelo Estado brasileiro.', highlight: false },
  { text: 'Sob essa ótica, é imperativo reconhecer que a exclusão digital perpetua desigualdades históricas e inviabiliza o exercício pleno da cidadania.', highlight: true, tag: 'Repertório' },
  { text: 'Ademais, segundo Bernardo Toro, a educação é o vetor mais eficaz de transformação social, o que reforça a centralidade da alfabetização digital nas escolas públicas.', highlight: false },
  { text: 'Diante do exposto, é dever do Estado, por meio do MEC, implementar programas de inclusão digital nas escolas, com fiscalização do TCU, para garantir o direito de todos ao conhecimento.', highlight: false },
];

export default function RedacaoPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Redação"
        subtitle="Correção por IA em segundos, pelos critérios oficiais do ENEM"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]">
            <Send className="h-4 w-4" />
            Enviar redação
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Essay preview */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm-soft">
            <div className="flex items-center justify-between border-b border-border/70 px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-brand text-white">
                  <Bot className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-foreground">Redação #42 · Tecnologia e cidadania</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-semibold text-accent">
                <Sparkles className="h-3 w-3" /> corrigida
              </span>
            </div>
            <div className="space-y-2 p-5">
              {PARAGRAPHS.map((p, i) => (
                <p
                  key={i}
                  className={`rounded-lg px-3 py-2 text-sm leading-relaxed ${
                    p.highlight ? 'bg-highlight/10 text-foreground ring-1 ring-highlight/30' : 'text-foreground-muted'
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
            <div className="grid gap-3 border-t border-border/70 p-5 sm:grid-cols-3">
              <FeedbackItem icon={CheckCircle2} tone="accent" title="Coesão" text="Conectivos bem empregados." />
              <FeedbackItem icon={AlertTriangle} tone="highlight" title="Argumentação" text="Amplie o repertório no 3º parágrafo." />
              <FeedbackItem icon={Lightbulb} tone="primary" title="Proposta" text="Detalhe o agente e o meio." />
            </div>
          </div>
        </div>

        {/* Score */}
        <div className="space-y-5 lg:col-span-5">
          <StaggerGroup>
            <StaggerItem>
              <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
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
                  <TrendingUp className="h-3.5 w-3.5" /> +120 pts vs. redação #41
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>

          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">Nota por competência</p>
            <div className="mt-4 space-y-3">
              {COMPETENCES.map((c) => (
                <div key={c.name}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground">{c.name}</span>
                    <span className="font-mono text-xs font-semibold text-foreground">{c.score}/{c.max}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-gradient-brand transition-all duration-700" style={{ width: `${(c.score / c.max) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">Evolução histórica</p>
            </div>
            <div className="mt-3 flex h-20 items-end gap-1.5">
              {[560, 620, 680, 720, 780, 820, 880, 940].map((h, i) => (
                <div key={i} className="flex-1">
                  <div className="w-full rounded-md bg-gradient-to-t from-primary/40 to-primary" style={{ height: `${(h / 1000) * 100}%` }} />
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-foreground-muted">Últimas 8 redações · +380 pontos</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeedbackItem({ icon: Icon, tone, title, text }: { icon: React.ElementType; tone: 'accent' | 'highlight' | 'primary'; title: string; text: string }) {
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
