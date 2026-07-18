'use client';

import { PageHeader, StaggerGroup, StaggerItem } from '@/components/dashboard/shared';
import { Repeat, Flame, CheckCircle2, RotateCw } from 'lucide-react';

const DECKS = [
  { title: 'Funções quadráticas', cards: 48, due: 12, tone: 'primary' },
  { title: 'Genética — Mendel', cards: 32, due: 8, tone: 'accent' },
  { title: 'Literatura brasileira', cards: 56, due: 0, tone: 'highlight' },
  { title: 'Geopolítica contemporânea', cards: 40, due: 4, tone: 'secondary' },
  { title: 'Química orgânica', cards: 64, due: 0, tone: 'primary' },
  { title: 'Cinemática', cards: 28, due: 16, tone: 'accent' },
];

export default function FlashcardsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Flashcards" subtitle="Repetições espaçadas que fixam o conteúdo no momento certo" />

      <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Repeat className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">268</p>
            <p className="text-xs text-foreground-muted">Cartões totais</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">192</p>
            <p className="text-xs text-foreground-muted">Dominados</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-highlight/10 text-highlight">
              <Flame className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">40</p>
            <p className="text-xs text-foreground-muted">Para revisar hoje</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/10 text-secondary">
              <RotateCw className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">85%</p>
            <p className="text-xs text-foreground-muted">Taxa de retenção</p>
          </div>
        </StaggerItem>
      </StaggerGroup>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DECKS.map((d, i) => (
          <div key={i} className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg-soft">
            <div className="flex items-center justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-xl bg-${d.tone}/10 text-${d.tone}`}>
                <Repeat className="h-5 w-5" />
              </span>
              {d.due > 0 && (
                <span className="rounded-full bg-highlight/10 px-2.5 py-1 text-[10px] font-semibold text-highlight">
                  {d.due} para hoje
                </span>
              )}
            </div>
            <p className="mt-4 font-display text-base font-bold text-foreground">{d.title}</p>
            <p className="mt-1 text-xs text-foreground-muted">{d.cards} cartões</p>
            <button className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-all ${d.due > 0 ? 'bg-gradient-brand text-white shadow-md-soft hover:scale-[1.02]' : 'border border-border bg-background-subtle text-foreground-muted hover:border-primary/30 hover:text-primary'}`}>
              {d.due > 0 ? 'Revisar agora' : 'Estudar'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
