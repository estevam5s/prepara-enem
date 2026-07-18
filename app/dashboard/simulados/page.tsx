'use client';

import React from 'react';
import { PageHeader, StaggerGroup, StaggerItem } from '@/components/dashboard/shared';
import { ClipboardList, Clock, Play, Trophy, TrendingUp, Plus } from 'lucide-react';

const SIMULADOS = [
  { title: 'Simulado ENEM 2024 — Dia 1', questions: 90, time: '2h 30min', score: 768, done: true, tone: 'primary' },
  { title: 'Simulado ENEM 2024 — Dia 2', questions: 90, time: '3h 30min', score: 812, done: true, tone: 'accent' },
  { title: 'Simulado temático — Matemática', questions: 45, time: '1h 30min', score: null, done: false, tone: 'highlight' },
  { title: 'Simulado temático — Redação', questions: 1, time: '30min', score: 940, done: true, tone: 'secondary' },
  { title: 'Simulado temático — Ciências Humanas', questions: 45, time: '1h 30min', score: null, done: false, tone: 'primary' },
  { title: 'Simulado temático — Linguagens', questions: 45, time: '1h 30min', score: 740, done: true, tone: 'accent' },
];

export default function SimuladosPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Simulados"
        subtitle="Formato real do ENEM, cronometrado e corrigido automaticamente"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]">
            <Plus className="h-4 w-4" />
            Criar simulado
          </button>
        }
      />

      <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <ClipboardList className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">42</p>
            <p className="text-xs text-foreground-muted">Simulados feitos</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
              <Trophy className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">812</p>
            <p className="text-xs text-foreground-muted">Melhor nota</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-highlight/10 text-highlight">
              <TrendingUp className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">+44</p>
            <p className="text-xs text-foreground-muted">Evolução média</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/10 text-secondary">
              <Clock className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">2h 30min</p>
            <p className="text-xs text-foreground-muted">Tempo médio</p>
          </div>
        </StaggerItem>
      </StaggerGroup>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SIMULADOS.map((s, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl-soft"
          >
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.15), transparent 70%)' }}
              aria-hidden
            />
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold bg-${s.tone}/10 text-${s.tone}`}>
                <Clock className="h-3 w-3" /> {s.time}
              </span>
              <span className="font-mono text-[10px] text-foreground-subtle">{s.questions} questões</span>
            </div>
            <p className="mt-4 font-display text-base font-bold text-foreground">{s.title}</p>
            {s.done && s.score !== null && (
              <div className="mt-3 flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold text-gradient-brand">{s.score}</span>
                <span className="text-xs text-foreground-muted">/ 1000</span>
              </div>
            )}
            <button
              className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-all ${
                s.done
                  ? 'border border-border bg-background-subtle text-foreground-muted hover:border-primary/30 hover:text-primary'
                  : 'bg-gradient-brand text-white shadow-md-soft hover:scale-[1.02]'
              }`}
            >
              {s.done ? 'Refazer' : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Iniciar
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
