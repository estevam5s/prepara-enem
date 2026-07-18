'use client';

import { motion } from 'framer-motion';
import { Star, Quote, Award } from 'lucide-react';
import { Reveal } from './Reveal';

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  score: number;
  text: string;
  rating: number;
}

const TESTIMONIALS_LEFT: Testimonial[] = [
  {
    name: 'Marina Costa',
    role: 'Aprovada em Medicina — USP',
    avatar: 'https://images.pexels.com/photos/5906041/pexels-photo-5906041.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 847,
    text: 'A correção de redação da PreparaAI mudou meu jogo. Em 3 meses minha nota saltou de 560 para 920. O cronograma me manteve focada todos os dias.',
    rating: 5,
  },
  {
    name: 'Lucas Ribeiro',
    role: 'Aprovado em Computação — UNICAMP',
    avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 856,
    text: 'O ranking me deu competição saudável. Ver minha evolução subindo no gráfico a cada semana foi a motivação que faltava nos últimos meses.',
    rating: 5,
  },
  {
    name: 'Bruno Carvalho',
    role: 'Aprovado em Direito — UFMG',
    avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 798,
    text: 'Os flashcards e as revisões espaçadas salvaram minha memória. Estudei menos horas, mas com muito mais qualidade. Valeu cada minuto.',
    rating: 5,
  },
  {
    name: 'Ana Beatriz',
    role: 'Aprovada em Medicina — UNIFESP',
    avatar: 'https://images.pexels.com/photos/5905905/pexels-photo-5905905.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 832,
    text: 'O simulado é idêntico ao ENEM. Cheguei no dia da prova sabendo exatamente como gerenciar o tempo. Zero ansiedade, máxima performance.',
    rating: 5,
  },
];

const TESTIMONIALS_RIGHT: Testimonial[] = [
  {
    name: 'Pedro Almeida',
    role: 'Aprovado em Engenharia — ITA',
    avatar: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 892,
    text: 'Os simulados são idênticos ao ENEM. A IA apontou exatamente onde eu perdia pontos em Matemática e montou um plano que me levou ao ITA.',
    rating: 5,
  },
  {
    name: 'Júlia Fernandes',
    role: 'Aprovada em Direito — UFRJ',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 810,
    text: 'Os flashcards e as revisões espaçadas salvaram minha memória. Estudei menos horas, mas com muito mais qualidade. Valeu cada minuto.',
    rating: 5,
  },
  {
    name: 'Rafael Souza',
    role: 'Aprovado em Medicina — UFRGS',
    avatar: 'https://images.pexels.com/photos/3786304/pexels-photo-3786304.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 824,
    text: 'A IA me mostrou que eu gastava 70% do tempo revisando o que já dominava. Com o cronograma adaptativo, foquei no que realmente precisava.',
    rating: 5,
  },
  {
    name: 'Carla Mendes',
    role: 'Aprovada em Arquitetura — USP',
    avatar: 'https://images.pexels.com/photos/5938587/pexels-photo-5938587.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 789,
    text: 'A correção de redação por IA é absurda. Recebi nota por competência, erros destacados e sugestões de repertório em segundos. Evolui demais.',
    rating: 5,
  },
];

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-7 shadow-sm-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl-soft">
      <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/10 transition-colors group-hover:text-primary/20" aria-hidden />
      <div className="flex items-center gap-1">
        {Array.from({ length: t.rating }).map((_, j) => (
          <Star key={j} className="h-4 w-4 fill-highlight text-highlight" />
        ))}
      </div>
      <p className="mt-4 text-base leading-relaxed text-foreground">&ldquo;{t.text}&rdquo;</p>
      <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
        <img
          src={t.avatar}
          alt={t.name}
          className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
          loading="lazy"
        />
        <div className="flex-1">
          <p className="font-display text-sm font-bold text-foreground">{t.name}</p>
          <p className="text-xs text-foreground-muted">{t.role}</p>
        </div>
        <div className="text-right">
          <p className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-bold text-accent">
            <Award className="h-3.5 w-3.5" />
            {t.score}
          </p>
          <p className="mt-1 text-[10px] text-foreground-subtle">nota ENEM</p>
        </div>
      </div>
    </article>
  );
}

function InfiniteColumn({ items, direction = 'up' }: { items: Testimonial[]; direction?: 'up' | 'down' }) {
  const duplicated = [...items, ...items];
  return (
    <div className="relative flex flex-col gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex flex-col gap-6"
        animate={{ y: direction === 'up' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {duplicated.map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </motion.div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37,99,235,0.06), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(16,185,129,0.05), transparent 50%)',
        }}
        aria-hidden
      />
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="eyebrow">
            Depoimentos
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Histórias de aprovação
            <br />
            <span className="text-gradient-brand">que começaram aqui.</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-lg text-foreground-muted">
            Estudantes reais que transformaram sua preparação com a PreparaAI.
          </Reveal>
        </div>

        {/* Infinite scrolling columns */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <InfiniteColumn items={TESTIMONIALS_LEFT} direction="up" />
          <InfiniteColumn items={TESTIMONIALS_RIGHT} direction="down" />
        </div>
      </div>
    </section>
  );
}
