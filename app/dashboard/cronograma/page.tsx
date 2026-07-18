'use client';

import React from 'react';
import { PageHeader, StaggerGroup, StaggerItem } from '@/components/dashboard/shared';
import { CalendarRange, Clock, CheckCircle2, Plus, Flame } from 'lucide-react';

const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const SCHEDULE = [
  { day: 0, time: '09:00', label: 'Matemática — Funções quadráticas', duration: '90min', done: true, tone: 'primary' },
  { day: 0, time: '14:00', label: 'História — Era Vargas', duration: '60min', done: true, tone: 'highlight' },
  { day: 1, time: '09:00', label: 'Biologia — Ecologia', duration: '90min', done: true, tone: 'accent' },
  { day: 1, time: '11:00', label: 'Redação — Argumentação', duration: '60min', active: true, tone: 'primary' },
  { day: 2, time: '09:00', label: 'Química — Ligações químicas', duration: '90min', tone: 'secondary' },
  { day: 2, time: '14:00', label: 'Português — Coesão e coerência', duration: '60min', tone: 'primary' },
  { day: 3, time: '09:00', label: 'Física — Cinemática', duration: '90min', tone: 'highlight' },
  { day: 4, time: '09:00', label: 'Geografia — Geopolítica', duration: '90min', tone: 'accent' },
  { day: 4, time: '11:00', label: 'Filosofia — Ética', duration: '60min', tone: 'secondary' },
  { day: 5, time: '10:00', label: 'Simulado temático — Matemática', duration: '2h', tone: 'primary' },
  { day: 6, time: '10:00', label: 'Revisão — Flashcards', duration: '45min', tone: 'highlight' },
];

export default function CronogramaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Cronograma"
        subtitle="Plano adaptativo gerado pela IA · semana de 22 a 28 de julho"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]">
            <Plus className="h-4 w-4" />
            Adicionar tópico
          </button>
        }
      />

      {/* Stats */}
      <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Clock className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">14h 30min</p>
            <p className="text-xs text-foreground-muted">Carga semanal</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">3/11</p>
            <p className="text-xs text-foreground-muted">Concluídas</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-highlight/10 text-highlight">
              <Flame className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">42 dias</p>
            <p className="text-xs text-foreground-muted">Sequência</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/10 text-secondary">
              <CalendarRange className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">5</p>
            <p className="text-xs text-foreground-muted">Matérias esta semana</p>
          </div>
        </StaggerItem>
      </StaggerGroup>

      {/* Weekly grid */}
      <div className="grid gap-3 md:grid-cols-7">
        {DAYS.map((d, i) => {
          const dayItems = SCHEDULE.filter((s) => s.day === i);
          return (
            <div key={d} className="rounded-2xl border border-border/60 bg-card p-3 shadow-sm-soft">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-foreground">{d}</p>
                <span className="text-[10px] text-foreground-subtle">{dayItems.length}</span>
              </div>
              <div className="space-y-2">
                {dayItems.length === 0 && (
                  <div className="rounded-lg border border-dashed border-border py-4 text-center text-[10px] text-foreground-subtle">
                    Livre
                  </div>
                )}
                {dayItems.map((item, j) => (
                  <div
                    key={j}
                    className={`rounded-lg border p-2 text-[11px] transition-all hover:translate-x-0.5 ${
                      item.done
                        ? 'border-accent/30 bg-accent/5 text-accent'
                        : item.active
                        ? 'border-primary/40 bg-primary/5 text-primary ring-2 ring-primary/20'
                        : 'border-border bg-background-subtle text-foreground-muted hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold">{item.time}</span>
                      <span className="text-[9px] text-foreground-subtle">{item.duration}</span>
                    </div>
                    <p className="mt-1 font-medium leading-tight">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Focus areas */}
      <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
        <p className="font-display text-base font-bold text-foreground">Foco da semana</p>
        <p className="mt-1 text-xs text-foreground-muted">Tópicos priorizados pela IA com base no seu desempenho</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {['Funções quadráticas', 'Genética', 'Literatura', 'Geopolítica', 'Química orgânica', 'Cinemática', 'Ética'].map((t) => (
            <span key={t} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
