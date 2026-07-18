'use client';

import { PageHeader } from '@/components/dashboard/shared';
import { Target, Plus, TrendingUp } from 'lucide-react';

const METAS = [
  { label: 'Nota ENEM', current: 820, target: 900, tone: 'primary', progress: 82 },
  { label: 'Redação', current: 940, target: 980, tone: 'accent', progress: 88 },
  { label: 'Matemática', current: 720, target: 850, tone: 'highlight', progress: 65 },
  { label: 'Simulados no mês', current: 12, target: 20, tone: 'secondary', progress: 60 },
];

export default function MetasPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Metas"
        subtitle="Acompanhe e ajuste seus objetivos de desempenho"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]">
            <Plus className="h-4 w-4" />
            Nova meta
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {METAS.map((m) => (
          <div key={m.label} className="group rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`grid h-10 w-10 place-items-center rounded-xl bg-${m.tone}/10 text-${m.tone}`}>
                  <Target className="h-5 w-5" />
                </div>
                <p className="font-display text-base font-bold text-foreground">{m.label}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-semibold text-accent">
                <TrendingUp className="h-3 w-3" /> no caminho
              </span>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <span className="font-display text-3xl font-extrabold text-foreground">{m.current}</span>
              <span className="text-sm text-foreground-muted">/ {m.target}</span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-muted">
              <div className={`h-full rounded-full bg-${m.tone} transition-all duration-700`} style={{ width: `${m.progress}%` }} />
            </div>
            <p className="mt-2 text-xs text-foreground-muted">{m.progress}% concluído</p>
          </div>
        ))}
      </div>
    </div>
  );
}
