'use client';

import { useState } from 'react';
import { PLATFORM_MODULES } from '@/constants/landing';
import { Reveal } from './Reveal';
import { cn } from '@/lib/utils';
import {
  TrendingUp,
  CheckCircle2,
  Clock,
  Flame,
  Target,
  Trophy,
  Bot,
  CalendarRange,
  ListChecks,
  NotebookPen,
  Award,
  Star,
} from 'lucide-react';

export function StudyPlatform() {
  const [active, setActive] = useState<(typeof PLATFORM_MODULES)[number]['id']>('dashboard');

  return (
    <section id="plataforma" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-mesh opacity-50" aria-hidden />
      <div className="container-premium relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            A plataforma
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Um software de verdade,
            <br />
            <span className="text-gradient-brand">não um PDF bonito.</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-lg text-foreground-muted">
            Cada módulo foi desenhado como produto. Navegue por um sistema real de preparação para o ENEM.
          </Reveal>
        </div>

        {/* Tabs */}
        <Reveal delay={120} className="mt-12">
          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2 rounded-2xl border border-border/60 bg-card p-2 shadow-sm-soft">
            {PLATFORM_MODULES.map((m) => (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all',
                  active === m.id
                    ? 'bg-gradient-brand text-white shadow-md-soft'
                    : 'text-foreground-muted hover:bg-primary/5 hover:text-foreground'
                )}
              >
                <m.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{m.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Mockup */}
        <Reveal delay={160} className="mt-10">
          <div className="relative mx-auto max-w-5xl">
            <div
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[2.5rem] opacity-50 blur-3xl"
              style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.18), rgba(16,185,129,0.14))' }}
              aria-hidden
            />
            <div className="overflow-hidden rounded-2xl border border-white/60 bg-card/95 shadow-2xl-soft backdrop-blur-xl">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-foreground-subtle">
                  preparaai.com.br/{active}
                </span>
                <span className="text-xs font-semibold text-primary">PreparaAI</span>
              </div>

              <div className="grid min-h-[28rem] grid-cols-12">
                {/* Sidebar */}
                <aside className="col-span-3 hidden border-r border-border/60 bg-background-subtle p-4 md:block">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-white">
                      <Bot className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold">Olá, Marina</p>
                      <p className="text-[10px] text-foreground-subtle">Plano Premium</p>
                    </div>
                  </div>
                  <nav className="mt-5 space-y-1">
                    {PLATFORM_MODULES.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setActive(m.id)}
                        className={cn(
                          'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors',
                          active === m.id
                            ? 'bg-primary/10 text-primary'
                            : 'text-foreground-muted hover:bg-primary/5'
                        )}
                      >
                        <m.icon className="h-4 w-4" />
                        {m.label}
                      </button>
                    ))}
                  </nav>
                  <div className="mt-6 rounded-xl border border-accent/30 bg-accent/5 p-3">
                    <div className="flex items-center gap-2">
                      <Flame className="h-4 w-4 text-highlight" />
                      <p className="text-[11px] font-semibold text-foreground">Sequência</p>
                    </div>
                    <p className="mt-1 font-display text-2xl font-extrabold text-foreground">42 dias</p>
                    <p className="text-[10px] text-foreground-muted">Continue assim!</p>
                  </div>
                </aside>

                {/* Content */}
                <div className="col-span-12 p-5 md:col-span-9">
                  {active === 'dashboard' && <DashboardView />}
                  {active === 'cronograma' && <CronogramaView />}
                  {active === 'questoes' && <QuestoesView />}
                  {active === 'simulados' && <SimuladosView />}
                  {active === 'redacao' && <RedacaoView />}
                  {active === 'ranking' && <RankingView />}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Module views ---------- */

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
        <p className="text-xs text-foreground-muted">{subtitle}</p>
      </div>
      <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-semibold text-accent">
        <TrendingUp className="h-3 w-3" /> ao vivo
      </span>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="space-y-4">
      <Header title="Dashboard" subtitle="Seu desempenho em um olhar" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: Target, label: 'Meta ENEM', value: '820', tone: 'text-primary' },
          { icon: Trophy, label: 'Ranking', value: '#128', tone: 'text-accent' },
          { icon: Flame, label: 'Sequência', value: '42', tone: 'text-highlight' },
          { icon: Star, label: 'Acertos', value: '78%', tone: 'text-secondary' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border/60 bg-background-subtle p-3">
            <div className="flex items-center gap-2">
              <s.icon className={`h-4 w-4 ${s.tone}`} />
              <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">{s.label}</p>
            </div>
            <p className="mt-1.5 font-display text-2xl font-extrabold text-foreground">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
          <p className="text-xs font-semibold text-foreground">Evolução por matéria</p>
          <div className="mt-3 space-y-2.5">
            {[
              ['Matemática', 82, 'bg-primary'],
              ['Linguagens', 74, 'bg-secondary'],
              ['Ciências Humanas', 88, 'bg-accent'],
              ['Ciências da Natureza', 68, 'bg-highlight'],
            ].map(([label, v, color]) => (
              <div key={label as string} className="flex items-center gap-3">
                <span className="w-32 text-xs text-foreground-muted">{label}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${color}`} style={{ width: `${v}%` }} />
                </div>
                <span className="w-9 text-right font-mono text-xs font-semibold text-foreground">{v}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
          <p className="text-xs font-semibold text-foreground">Próximas revisões</p>
          <div className="mt-3 space-y-2">
            {[
              ['Funções quadráticas', 'Hoje', 'text-primary'],
              ['Revolução Industrial', 'Amanhã', 'text-accent'],
              ['Ecologia — cadeias', 'Sex', 'text-highlight'],
            ].map(([label, when, tone]) => (
              <div key={label as string} className="flex items-center justify-between rounded-lg border border-border/60 bg-card px-3 py-2">
                <span className="text-xs font-medium text-foreground">{label}</span>
                <span className={`text-[10px] font-semibold ${tone}`}>{when}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CronogramaView() {
  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  return (
    <div className="space-y-4">
      <Header title="Cronograma" subtitle="Plano adaptativo gerado pela IA" />
      <div className="grid grid-cols-7 gap-2">
        {days.map((d, i) => (
          <div key={d} className="rounded-xl border border-border/60 bg-background-subtle p-2.5">
            <p className="text-[10px] font-semibold uppercase text-foreground-subtle">{d}</p>
            <div className="mt-2 space-y-1.5">
              {[0, 1, 2].map((j) => {
                const has = (i + j) % 3 !== 0;
                return has ? (
                  <div
                    key={j}
                    className={`rounded-md px-1.5 py-1 text-[9px] font-medium ${
                      j === 0 ? 'bg-primary/10 text-primary' : j === 1 ? 'bg-accent/10 text-accent' : 'bg-highlight/10 text-highlight'
                    }`}
                  >
                    {['Mat', 'Bio', 'Hist'][j]}
                  </div>
                ) : (
                  <div key={j} className="h-5 rounded-md bg-muted/50" />
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
        <p className="text-xs font-semibold text-foreground">Foco da semana</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {['Funções', 'Genética', 'Literatura', 'Geopolítica', 'Química orgânica'].map((t) => (
            <span key={t} className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[11px] font-medium text-primary">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuestoesView() {
  return (
    <div className="space-y-4">
      <Header title="Banco de Questões" subtitle="1M+ questões reais com resolução" />
      <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">Matemática · Difícil</span>
          <span className="font-mono text-[10px] text-foreground-subtle">Questão 1284</span>
        </div>
        <p className="mt-3 text-sm font-medium text-foreground">
          Uma função do segundo grau f(x) = ax² + bx + c tem vértice no ponto (2, -8) e raízes reais distintas. Qual o valor de a + b + c?
        </p>
        <div className="mt-3 space-y-2">
          {['-12', '-8', '-4', '0'].map((opt, i) => (
            <div
              key={opt}
              className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                i === 1 ? 'border-accent/40 bg-accent/5 text-accent' : 'border-border bg-card text-foreground-muted hover:border-primary/30'
              }`}
            >
              <span className="grid h-6 w-6 place-items-center rounded-full border border-current text-[11px] font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
              {i === 1 && <CheckCircle2 className="ml-auto h-4 w-4" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SimuladosView() {
  return (
    <div className="space-y-4">
      <Header title="Simulados" subtitle="Formato real do ENEM, cronometrado" />
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ['Simulado ENEM 2024 — Dia 1', '90 questões', '2h 30min', 'primary'],
          ['Simulado ENEM 2024 — Dia 2', '90 questões', '3h 30min', 'accent'],
          ['Simulado temático — Matemática', '45 questões', '1h 30min', 'highlight'],
          ['Simulado temático — Redação', '1 redação', '30min', 'secondary'],
        ].map(([title, q, time, tone]) => (
          <div key={title} className="rounded-xl border border-border/60 bg-background-subtle p-4">
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-${tone}/10 text-${tone}`}>
                <Clock className="h-3 w-3" /> {time}
              </span>
              <span className="font-mono text-[10px] text-foreground-subtle">{q}</span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-foreground">{title}</p>
            <button className="mt-3 w-full rounded-lg bg-gradient-brand px-3 py-2 text-xs font-semibold text-white">
              Iniciar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function RedacaoView() {
  return (
    <div className="space-y-4">
      <Header title="Redação" subtitle="Correção por IA em segundos" />
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
          <p className="text-xs font-semibold text-foreground">Sua redação</p>
          <div className="mt-2 space-y-1.5">
            {[
              'No contexto contemporâneo, a democratização do acesso à tecnologia configura-se como desafio urgente.',
              'Sob essa ótica, é imperativo reconhecer que a exclusão digital perpetua desigualdades históricas.',
              'Ademais, segundo Bernardo Toro, a educação é o vetor mais eficaz de transformação social.',
            ].map((line, i) => (
              <p
                key={i}
                className={`rounded-lg px-2.5 py-1.5 text-xs leading-relaxed ${
                  i === 2 ? 'bg-highlight/10 text-foreground' : 'bg-card text-foreground-muted'
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-foreground">Nota por competência</p>
            <span className="font-display text-2xl font-extrabold text-gradient-brand">940</span>
          </div>
          <div className="mt-3 space-y-2">
            {[
              ['C1', 160, 200],
              ['C2', 180, 200],
              ['C3', 200, 200],
              ['C4', 200, 200],
              ['C5', 200, 200],
            ].map(([c, v, max]) => (
              <div key={c as string} className="flex items-center gap-2.5">
                <span className="w-6 font-mono text-[10px] text-foreground-subtle">{c}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${(Number(v) / Number(max)) * 100}%` }} />
                </div>
                <span className="w-12 text-right font-mono text-[10px] font-semibold text-foreground">{v}/{max}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RankingView() {
  return (
    <div className="space-y-4">
      <Header title="Ranking" subtitle="Compare-se com o Brasil inteiro" />
      <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
        {[
          ['#1', 'Lucas R.', 856, 'gold'],
          ['#2', 'Marina C.', 847, 'silver'],
          ['#3', 'Pedro A.', 892, 'bronze'],
          ['#128', 'Você', 820, 'primary'],
        ].map(([pos, name, score, tone]) => (
          <div
            key={pos as string}
            className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${
              name === 'Você' ? 'border border-primary/30 bg-primary/5' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`grid h-8 w-8 place-items-center rounded-lg text-xs font-bold bg-${tone}/10 text-${tone}`}>{pos}</span>
              <div>
                <p className="text-sm font-semibold text-foreground">{name}</p>
                <p className="text-[10px] text-foreground-subtle">Pontos: {score}</p>
              </div>
            </div>
            {name === 'Você' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                <Award className="h-3 w-3" /> você
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
