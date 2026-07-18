'use client';

import { PageHeader } from '@/components/dashboard/shared';
import { Trophy, Award, TrendingUp } from 'lucide-react';

const RANKING = [
  { pos: 1, name: 'Lucas Ribeiro', score: 892, avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', medal: 'gold' },
  { pos: 2, name: 'Marina Costa', score: 847, avatar: 'https://images.pexels.com/photos/5906041/pexels-photo-5906041.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', medal: 'silver' },
  { pos: 3, name: 'Pedro Almeida', score: 856, avatar: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', medal: 'bronze' },
  { pos: 4, name: 'Júlia Fernandes', score: 810, avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', medal: null },
  { pos: 5, name: 'Bruno Carvalho', score: 798, avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', medal: null },
  { pos: 6, name: 'Ana Beatriz', score: 786, avatar: 'https://images.pexels.com/photos/5905905/pexels-photo-5905905.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', medal: null },
  { pos: 128, name: 'Você', score: 820, avatar: 'https://images.pexels.com/photos/5906041/pexels-photo-5906041.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', medal: null, you: true },
];

const medalColor: Record<string, string> = {
  gold: 'bg-highlight/10 text-highlight',
  silver: 'bg-foreground-subtle/10 text-foreground-subtle',
  bronze: 'bg-highlight/5 text-amber-700',
};

export default function RankingPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Ranking" subtitle="Compare seu desempenho com estudantes de todo o Brasil" />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-highlight/10 text-highlight">
            <Trophy className="h-5 w-5" />
          </div>
          <p className="mt-3 font-display text-2xl font-extrabold text-foreground">#128</p>
          <p className="text-xs text-foreground-muted">Sua posição</p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
            <TrendingUp className="h-5 w-5" />
          </div>
          <p className="mt-3 font-display text-2xl font-extrabold text-foreground">+8</p>
          <p className="text-xs text-foreground-muted">Posições nesta semana</p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm-soft">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <Award className="h-5 w-5" />
          </div>
          <p className="mt-3 font-display text-2xl font-extrabold text-foreground">Top 0.5%</p>
          <p className="text-xs text-foreground-muted">Nacional</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm-soft">
        {RANKING.map((r, i) => (
          <div
            key={r.pos}
            className={`flex items-center gap-4 px-5 py-4 transition-colors hover:bg-primary/5 ${
              r.you ? 'border-y border-primary/30 bg-primary/5' : i > 0 ? 'border-t border-border/60' : ''
            }`}
          >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${r.medal ? medalColor[r.medal] : 'bg-background-subtle text-foreground-muted'}`}>
              {r.pos}
            </span>
            <img src={r.avatar} alt={r.name} className="h-10 w-10 rounded-full object-cover" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">{r.name}</p>
              {r.you && <span className="text-[10px] font-semibold text-primary">você</span>}
            </div>
            <span className="font-display text-lg font-extrabold text-foreground">{r.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
