'use client';

import React from 'react';
import Link from 'next/link';
import {
  Target,
  Trophy,
  Flame,
  Star,
  TrendingUp,
  CalendarRange,
  CheckCircle2,
  Bot,
  ArrowRight,
  Clock,
  Award,
  BookOpen,
  Zap,
} from 'lucide-react';
import { PageHeader, StatCard, StaggerGroup, StaggerItem } from '@/components/dashboard/shared';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Bom dia, Marina"
        subtitle="Você está a 42 dias de sequência. Continue assim!"
        action={
          <Link
            href="/dashboard/cronograma"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]"
          >
            Estudar agora
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Stats */}
      <StaggerGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StaggerItem>
          <StatCard icon={Target} label="Meta ENEM" value="820" trend="12 pts" trendUp tone="primary" />
        </StaggerItem>
        <StaggerItem>
          <StatCard icon={Trophy} label="Posição no ranking" value="#128" trend="8 posições" trendUp tone="accent" />
        </StaggerItem>
        <StaggerItem>
          <StatCard icon={Flame} label="Sequência de estudos" value="42 dias" tone="highlight" />
        </StaggerItem>
        <StaggerItem>
          <StatCard icon={Star} label="Taxa de acertos" value="78%" trend="4%" trendUp tone="secondary" />
        </StaggerItem>
      </StaggerGroup>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Evolution chart */}
        <div className="lg:col-span-2">
          <EvolutionChart />
        </div>
        {/* Today schedule */}
        <div>
          <TodaySchedule />
        </div>
      </div>

      {/* Secondary grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <SubjectPerformance />
        <RecentActivity />
        <QuickActions />
      </div>

      {/* Achievements + essay */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AchievementsWidget />
        <EssayWidget />
      </div>
    </div>
  );
}

/* ---------- Widgets ---------- */

function EvolutionChart() {
  const data = [42, 48, 45, 55, 52, 68, 72, 65, 78, 82, 88, 92];
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">Evolução mensal</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-foreground">
            820 <span className="text-sm font-medium text-foreground-muted">/ 1000</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
          <TrendingUp className="h-3.5 w-3.5" /> +18% no mês
        </span>
      </div>

      {/* Chart */}
      <div className="mt-6 flex h-44 items-end gap-2">
        {data.map((v, i) => (
          <div key={i} className="group flex flex-1 flex-col items-center gap-2">
            <div className="relative w-full">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-primary/30 to-primary transition-all duration-500 hover:from-primary/50 hover:to-primary"
                style={{ height: `${(v / 100) * 160}px` }}
              />
              <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background opacity-0 transition-opacity group-hover:opacity-100">
                {v}
              </div>
            </div>
            <span className="text-[9px] font-medium text-foreground-subtle">{months[i]}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
        <div className="flex items-center gap-4 text-xs text-foreground-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" /> Nota simulada
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" /> Meta
          </span>
        </div>
        <Link href="/dashboard/evolucao" className="text-xs font-semibold text-primary hover:underline">
          Ver detalhes →
        </Link>
      </div>
    </div>
  );
}

function TodaySchedule() {
  const items = [
    { time: '09:00', label: 'Matemática — Funções quadráticas', done: true, tone: 'accent' },
    { time: '11:00', label: 'Redação — Prática de argumentação', active: true, tone: 'primary' },
    { time: '14:00', label: 'Biologia — Ecologia e ecossistemas', tone: 'highlight' },
    { time: '16:00', label: 'História — Era Vargas', tone: 'secondary' },
    { time: '19:00', label: 'Revisão — Flashcards de Química', tone: 'primary' },
  ];

  return (
    <div className="h-full overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarRange className="h-5 w-5 text-primary" />
          <p className="font-display text-base font-bold text-foreground">Cronograma de hoje</p>
        </div>
        <span className="text-xs font-semibold text-foreground-muted">3/5 concluídos</span>
      </div>

      <div className="mt-5 space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-12 font-mono text-[11px] font-semibold text-foreground-subtle">{item.time}</span>
            <div className="relative flex-1">
              <div
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all hover:translate-x-1 ${
                  item.done
                    ? 'border-accent/30 bg-accent/5 text-accent'
                    : item.active
                    ? 'border-primary/40 bg-primary/5 text-primary ring-2 ring-primary/20'
                    : 'border-border bg-background-subtle text-foreground-muted hover:border-primary/30'
                }`}
              >
                <span className="flex items-center gap-2">
                  {item.done ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : item.active ? (
                    <Clock className="h-3.5 w-3.5 animate-pulse" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground-subtle/40" />
                  )}
                  {item.label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/dashboard/cronograma"
        className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-background-subtle py-2.5 text-xs font-semibold text-foreground-muted transition-colors hover:border-primary/30 hover:text-primary"
      >
        Ver cronograma completo
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

function SubjectPerformance() {
  const subjects = [
    { name: 'Matemática', value: 82, tone: 'bg-primary' },
    { name: 'Linguagens', value: 74, tone: 'bg-secondary' },
    { name: 'Ciências Humanas', value: 88, tone: 'bg-accent' },
    { name: 'Ciências da Natureza', value: 68, tone: 'bg-highlight' },
    { name: 'Redação', value: 94, tone: 'bg-primary' },
  ];

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
      <div className="flex items-center gap-2">
        <BookOpen className="h-5 w-5 text-primary" />
        <p className="font-display text-base font-bold text-foreground">Desempenho por matéria</p>
      </div>
      <div className="mt-5 space-y-3.5">
        {subjects.map((s) => (
          <div key={s.name}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-medium text-foreground">{s.name}</span>
              <span className="font-mono text-xs font-semibold text-foreground">{s.value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${s.tone} transition-all duration-700`}
                style={{ width: `${s.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentActivity() {
  const activities = [
    { icon: CheckCircle2, text: 'Concluiu simulado de Matemática', time: 'há 2h', tone: 'text-accent' },
    { icon: Bot, text: 'Redação corrigida pela IA — nota 940', time: 'há 5h', tone: 'text-primary' },
    { icon: Award, text: 'Conquista: 40 dias de sequência', time: 'há 1d', tone: 'text-highlight' },
    { icon: BookOpen, text: 'Finalizou trilha de Funções', time: 'há 2d', tone: 'text-secondary' },
    { icon: Zap, text: 'Subiu 8 posições no ranking', time: 'há 3d', tone: 'text-primary' },
  ];

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
      <p className="font-display text-base font-bold text-foreground">Atividade recente</p>
      <div className="mt-5 space-y-4">
        {activities.map((a, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-background-subtle ${a.tone}`}>
              <a.icon className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-foreground">{a.text}</p>
              <p className="text-[10px] text-foreground-subtle">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { icon: Bot, label: 'Corrigir redação', href: '/dashboard/redacao', tone: 'bg-primary/10 text-primary' },
    { icon: ClipboardListIcon, label: 'Iniciar simulado', href: '/dashboard/simulados', tone: 'bg-accent/10 text-accent' },
    { icon: RepeatIcon, label: 'Revisar flashcards', href: '/dashboard/flashcards', tone: 'bg-highlight/10 text-highlight' },
    { icon: Bot, label: 'Perguntar ao tutor', href: '/dashboard/tutor', tone: 'bg-secondary/10 text-secondary' },
  ];

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
      <p className="font-display text-base font-bold text-foreground">Ações rápidas</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {actions.map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="group flex flex-col items-start gap-3 rounded-xl border border-border bg-background-subtle p-4 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-md-soft"
          >
            <span className={`grid h-10 w-10 place-items-center rounded-xl ${a.tone} transition-transform group-hover:scale-110`}>
              <a.icon className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold text-foreground">{a.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

// Local icons to avoid extra imports
function ClipboardListIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
    </svg>
  );
}
function RepeatIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

function AchievementsWidget() {
  const achievements = [
    { icon: Flame, title: '42 dias de sequência', desc: 'Estude todos os dias para manter', tone: 'bg-highlight/10 text-highlight', unlocked: true },
    { icon: Trophy, title: 'Top 200 nacional', desc: 'Você está no top 0.5%', tone: 'bg-accent/10 text-accent', unlocked: true },
    { icon: Award, title: 'Redação nota 940', desc: 'Próxima meta: 980', tone: 'bg-primary/10 text-primary', unlocked: true },
    { icon: Star, title: '100 simulados', desc: 'Faltam 12 simulados', tone: 'bg-secondary/10 text-secondary', unlocked: false },
  ];

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
      <div className="flex items-center justify-between">
        <p className="font-display text-base font-bold text-foreground">Conquistas</p>
        <Link href="/dashboard/conquistas" className="text-xs font-semibold text-primary hover:underline">
          Ver todas →
        </Link>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {achievements.map((a, i) => (
          <div
            key={i}
            className={`group relative overflow-hidden rounded-xl border p-4 transition-all hover:-translate-y-1 ${
              a.unlocked ? 'border-border/60 bg-background-subtle hover:border-primary/30' : 'border-dashed border-border bg-muted/30 opacity-60'
            }`}
          >
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${a.tone} transition-transform group-hover:scale-110`}>
              <a.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-xs font-bold text-foreground">{a.title}</p>
            <p className="mt-0.5 text-[10px] text-foreground-muted">{a.desc}</p>
            {!a.unlocked && (
              <span className="absolute right-2 top-2 text-[9px] font-semibold uppercase text-foreground-subtle">
                bloqueado
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EssayWidget() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)' }}
        aria-hidden
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-white">
            <Bot className="h-5 w-5" />
          </span>
          <p className="font-display text-base font-bold text-foreground">Última redação</p>
        </div>
        <span className="font-display text-2xl font-extrabold text-gradient-brand">940</span>
      </div>

      <div className="mt-5 space-y-2.5">
        {[
          ['C1', 160, 200],
          ['C2', 180, 200],
          ['C3', 140, 200],
          ['C4', 200, 200],
          ['C5', 200, 200],
        ].map(([c, v, max]) => (
          <div key={c as string} className="flex items-center gap-2.5">
            <span className="w-6 font-mono text-[10px] text-foreground-subtle">{c}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-brand transition-all duration-700"
                style={{ width: `${(Number(v) / Number(max)) * 100}%` }}
              />
            </div>
            <span className="w-12 text-right font-mono text-[10px] font-semibold text-foreground">{v}/{max}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-semibold text-accent">
          <TrendingUp className="h-3 w-3" /> +120 pts vs. anterior
        </span>
        <Link
          href="/dashboard/redacao"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
        >
          Nova redação
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
