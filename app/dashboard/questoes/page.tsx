'use client';

import React from 'react';
import { PageHeader, StaggerGroup, StaggerItem } from '@/components/dashboard/shared';
import { ListChecks, Filter, Search, CheckCircle2, XCircle, Clock, Plus } from 'lucide-react';

const QUESTIONS = [
  { id: 1284, subject: 'Matemática', topic: 'Funções', difficulty: 'Difícil', status: 'correta', enunciado: 'Uma função f(x) = ax² + bx + c tem vértice em (2, -8) e raízes reais distintas. O valor de a + b + c é?' },
  { id: 1283, subject: 'Biologia', topic: 'Genética', difficulty: 'Médio', status: 'correta', enunciado: 'No cruzamento entre indivíduos heterozigotos AaBb, qual a proporção fenotípica esperada na descendência?' },
  { id: 1282, subject: 'História', topic: 'Era Vargas', difficulty: 'Fácil', status: 'errada', enunciado: 'Qual medida do governo Vargas marcou o início da industrialização por substituição de importações?' },
  { id: 1281, subject: 'Química', topic: 'Ligações', difficulty: 'Médio', status: 'correta', enunciado: 'Qual o tipo de ligação predominante no composto NaCl e por que ele conduz corrente em solução?' },
  { id: 1280, subject: 'Português', topic: 'Coesão', difficulty: 'Difícil', status: 'pulada', enunciado: 'Identifique o conectivo que estabelece relação de conclusão no período composto apresentado.' },
  { id: 1279, subject: 'Física', topic: 'Cinemática', difficulty: 'Médio', status: 'correta', enunciado: 'Um móvel parte do repouso com aceleração de 2 m/s². Qual sua velocidade após 10 segundos?' },
  { id: 1278, subject: 'Geografia', topic: 'Geopolítica', difficulty: 'Difícil', status: 'errada', enunciado: 'Analise os fatores geopolíticos que contribuíram para a reconfiguração do mapa-múndi pós-1991.' },
  { id: 1277, subject: 'Filosofia', topic: 'Ética', difficulty: 'Fácil', status: 'correta', enunciado: 'Segundo Kant, o imperativo categórico se fundamenta em qual princípio moral universal?' },
];

const diffColor: Record<string, string> = {
  Fácil: 'bg-accent/10 text-accent',
  Médio: 'bg-highlight/10 text-highlight',
  Difícil: 'bg-error/10 text-error',
};
const statusColor: Record<string, string> = {
  correta: 'text-accent',
  errada: 'text-error',
  pulada: 'text-foreground-subtle',
};
const statusIcon: Record<string, React.ElementType> = {
  correta: CheckCircle2,
  errada: XCircle,
  pulada: Clock,
};

export default function QuestoesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Banco de Questões"
        subtitle="1M+ questões reais com resolução comentada"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]">
            <Plus className="h-4 w-4" />
            Nova sessão
          </button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-sm-soft sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle" />
          <input
            type="text"
            placeholder="Buscar por tópico, matéria ou palavra-chave..."
            className="w-full rounded-xl border border-border bg-background-subtle py-2.5 pl-10 pr-4 text-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background-subtle px-4 py-2.5 text-sm font-semibold text-foreground-muted transition-colors hover:border-primary/30 hover:text-primary">
          <Filter className="h-4 w-4" />
          Filtros
        </button>
      </div>

      {/* Stats */}
      <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <ListChecks className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">1.284</p>
            <p className="text-xs text-foreground-muted">Resolvidas</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">78%</p>
            <p className="text-xs text-foreground-muted">Taxa de acerto</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-highlight/10 text-highlight">
              <Clock className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">2.4min</p>
            <p className="text-xs text-foreground-muted">Tempo médio</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-error/10 text-error">
              <XCircle className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">282</p>
            <p className="text-xs text-foreground-muted">Erradas</p>
          </div>
        </StaggerItem>
      </StaggerGroup>

      {/* Questions list */}
      <div className="space-y-3">
        {QUESTIONS.map((q) => {
          const SIcon = statusIcon[q.status];
          return (
            <div
              key={q.id}
              className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md-soft"
            >
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-background-subtle ${statusColor[q.status]}`}>
                <SIcon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] text-foreground-subtle">#{q.id}</span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">{q.subject}</span>
                  <span className="rounded-full bg-background-subtle px-2 py-0.5 text-[10px] font-medium text-foreground-muted">{q.topic}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${diffColor[q.difficulty]}`}>{q.difficulty}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-foreground">{q.enunciado}</p>
              </div>
              <button className="opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-xs font-semibold text-primary hover:underline">Resolver →</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
