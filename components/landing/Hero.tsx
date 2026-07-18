'use client';

import React from 'react';
import {
  TrendingUp,
  Target,
  Trophy,
  Bot,
  CalendarRange,
  CheckCircle2,
  Flame,
  Sparkles,
  ArrowRight,
  Play,
  Star,
} from 'lucide-react';
import { TimelineAnimation } from '@/components/ui/hero-financial-utils/timeline-animation';

export function Hero() {
  const timelineRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <section
      ref={timelineRef}
      id="top"
      className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
    >
      {/* Soft gradient background — financial hero style */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% -10%, rgba(37,99,235,0.10) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 85% 20%, rgba(16,185,129,0.08) 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 10% 70%, rgba(14,165,233,0.06) 0%, transparent 50%)',
        }}
        aria-hidden
      />
      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-40" aria-hidden />

      <div className="container-premium relative">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <TimelineAnimation
            timelineRef={timelineRef}
            animationNum={1}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            ENEM com Inteligência Artificial
          </TimelineAnimation>

          {/* Headline */}
          <TimelineAnimation
            timelineRef={timelineRef}
            animationNum={2}
            as="h1"
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.75rem]"
          >
            Sua aprovação no ENEM{' '}
            <span className="relative whitespace-nowrap">
              <span className="text-gradient-brand">começa com IA</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2 9C60 3 120 3 298 6"
                  stroke="url(#hero-underline)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="hero-underline" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2563eb" />
                    <stop offset="0.5" stopColor="#0ea5e9" />
                    <stop offset="1" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            .
          </TimelineAnimation>

          {/* Subheadline */}
          <TimelineAnimation
            timelineRef={timelineRef}
            animationNum={3}
            as="p"
            className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-foreground-muted"
          >
            A plataforma definitiva para conquistar sua vaga na universidade. Trilhas inteligentes,
            cronograma automático, simulados e correção de redação por IA — tudo em um só lugar.
          </TimelineAnimation>

          {/* CTAs */}
          <TimelineAnimation
            timelineRef={timelineRef}
            animationNum={4}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="#cta"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-brand px-6 py-3.5 text-base font-semibold text-white shadow-lg-soft transition-transform hover:scale-[1.02] active:scale-95"
            >
              <span className="relative z-10">Começar gratuitamente</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
              <span className="absolute inset-0 bg-white/0 transition-colors group-hover:bg-white/10" />
            </a>
            <a
              href="#plataforma"
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-base font-semibold text-foreground shadow-sm-soft transition-all hover:border-primary/30 hover:shadow-md-soft"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-primary">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
              Ver a plataforma
            </a>
          </TimelineAnimation>

          {/* Trust row */}
          <TimelineAnimation
            timelineRef={timelineRef}
            animationNum={5}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-foreground-muted"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Sem cartão de crédito
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Plano em 30 segundos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Correção ilimitada
            </span>
          </TimelineAnimation>
        </div>

        {/* Framed dashboard mockup */}
        <TimelineAnimation
          timelineRef={timelineRef}
          animationNum={6}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          {/* Soft glow behind */}
          <div
            className="pointer-events-none absolute -inset-8 -z-10 rounded-[2.5rem] opacity-50 blur-3xl"
            style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.18), rgba(16,185,129,0.14))' }}
            aria-hidden
          />

          {/* Browser frame */}
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-2xl-soft">
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-border/70 bg-background-subtle px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-1 sm:flex">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-primary/10">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-primary">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-foreground-subtle">preparaai.com.br/dashboard</span>
              </div>
              <span className="text-xs font-semibold text-primary">PreparaAI</span>
            </div>

            {/* Dashboard content */}
            <div className="grid min-h-[26rem] grid-cols-12">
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
                  {[
                    { label: 'Dashboard', active: true },
                    { label: 'Cronograma', active: false },
                    { label: 'Questões', active: false },
                    { label: 'Simulados', active: false },
                    { label: 'Redação', active: false },
                    { label: 'Ranking', active: false },
                  ].map((m) => (
                    <span
                      key={m.label}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium ${
                        m.active ? 'bg-primary/10 text-primary' : 'text-foreground-muted'
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${m.active ? 'bg-primary' : 'bg-foreground-subtle/40'}`} />
                      {m.label}
                    </span>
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

              {/* Main */}
              <div className="col-span-12 p-5 md:col-span-9">
                {/* Stats row */}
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

                {/* Chart + schedule */}
                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                  <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">Evolução semanal</p>
                        <p className="font-display text-lg font-bold text-foreground">+18% acertos</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                        <TrendingUp className="h-3 w-3" /> subindo
                      </span>
                    </div>
                    <div className="mt-3 flex h-20 items-end gap-1.5">
                      {[38, 52, 44, 60, 48, 72, 88].map((h, i) => (
                        <div key={i} className="flex-1">
                          <div
                            className="w-full rounded-md bg-gradient-to-t from-primary/40 to-primary"
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-background-subtle p-4">
                    <div className="flex items-center gap-2">
                      <CalendarRange className="h-4 w-4 text-primary" />
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-subtle">Cronograma de hoje</p>
                    </div>
                    <div className="mt-3 space-y-2">
                      {[
                        { time: '09:00', label: 'Matemática — Funções', done: true },
                        { time: '11:00', label: 'Redação — Prática', active: true },
                        { time: '15:00', label: 'Biologia — Ecologia', done: false, active: false },
                      ].map((r) => (
                        <div key={r.time} className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] text-foreground-subtle">{r.time}</span>
                          <div
                            className={`flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                              r.done
                                ? 'border-accent/30 bg-accent/5 text-accent'
                                : r.active
                                ? 'border-primary/40 bg-primary/5 text-primary'
                                : 'border-border bg-card text-foreground-muted'
                            }`}
                          >
                            <span className="flex items-center gap-1.5">
                              {r.done && <CheckCircle2 className="h-3 w-3" />}
                              {r.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating accent cards */}
          <div className="absolute -left-6 top-1/3 hidden rounded-2xl border border-white/60 bg-card/90 p-3 shadow-xl-soft backdrop-blur-xl sm:block">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-white">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">Correção IA</p>
                <p className="font-display text-sm font-bold text-foreground">Nota 940 / 1000</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 bottom-1/4 hidden rounded-2xl border border-white/60 bg-card/90 p-3 shadow-xl-soft backdrop-blur-xl sm:block">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">Redação corrigida</p>
            <div className="mt-1.5 space-y-1">
              {[
                ['C1', 160],
                ['C2', 180],
                ['C3', 140],
              ].map(([c, v]) => (
                <div key={c} className="flex items-center gap-2">
                  <span className="w-5 font-mono text-[10px] text-foreground-subtle">{c}</span>
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-brand"
                      style={{ width: `${(Number(v) / 200) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-foreground-muted">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </TimelineAnimation>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" aria-hidden />
    </section>
  );
}
