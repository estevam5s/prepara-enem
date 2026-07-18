'use client';

import { PageHeader } from '@/components/dashboard/shared';
import { BarChart3 } from 'lucide-react';

export default function EstatisticasPage() {
  const subjects = [
    { name: 'Matemática', acertos: 82, total: 100, tone: 'bg-primary' },
    { name: 'Linguagens', acertos: 74, total: 100, tone: 'bg-secondary' },
    { name: 'Ciências Humanas', acertos: 88, total: 100, tone: 'bg-accent' },
    { name: 'Ciências da Natureza', acertos: 68, total: 100, tone: 'bg-highlight' },
    { name: 'Redação', acertos: 94, total: 100, tone: 'bg-primary' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Estatísticas" subtitle="Desempenho detalhado por área, matéria e tópico" />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            <p className="font-display text-base font-bold text-foreground">Acertos por área</p>
          </div>
          <div className="mt-5 space-y-4">
            {subjects.map((s) => (
              <div key={s.name}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{s.name}</span>
                  <span className="font-mono text-sm font-semibold text-foreground">{s.acertos}/{s.total}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${s.tone} transition-all duration-700`} style={{ width: `${s.acertos}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft">
          <p className="font-display text-base font-bold text-foreground">Distribuição de dificuldade</p>
          <div className="mt-5 space-y-3">
            {[
              { label: 'Fácil', value: 42, tone: 'bg-accent' },
              { label: 'Médio', value: 38, tone: 'bg-highlight' },
              { label: 'Difícil', value: 20, tone: 'bg-error' },
            ].map((d) => (
              <div key={d.label} className="flex items-center gap-3">
                <span className="w-16 text-sm text-foreground-muted">{d.label}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${d.tone}`} style={{ width: `${d.value}%` }} />
                </div>
                <span className="w-10 text-right font-mono text-sm font-semibold text-foreground">{d.value}%</span>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-border/60 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">Previsão de nota ENEM</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-gradient-brand">812 — 856</p>
            <p className="mt-1 text-xs text-foreground-muted">Intervalo com 90% de confiança</p>
          </div>
        </div>
      </div>
    </div>
  );
}
