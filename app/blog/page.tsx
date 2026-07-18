'use client';

import Link from 'next/link';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Clock, BookOpen, TrendingUp, Brain, FileText, Target, Sparkles } from 'lucide-react';

const POSTS = [
  {
    title: 'Como a TRI do ENEM realmente funciona (e como aproveitar isso)',
    excerpt: 'Entenda por que acertar questões fáceis vale mais que arriscar as difíceis — e como a PreparaAI treina essa estratégia.',
    category: 'Estratégia',
    readTime: '8 min',
    icon: TrendingUp,
    tone: 'primary',
    date: '15 jul 2026',
  },
  {
    title: 'Redação nota 1000: a estrutura que se repete em todas as aprovadas',
    excerpt: 'Analisamos 1.000 redações nota máxima e encontramos padrões claros. Veja o que todas têm em comum.',
    category: 'Redação',
    readTime: '12 min',
    icon: FileText,
    tone: 'accent',
    date: '12 jul 2026',
  },
  {
    title: 'Cronograma adaptativo: por que planilhas estáticas já não funcionam',
    excerpt: 'O estudo para o ENEM mudou. Veja por que um plano que se adapta a você supera qualquer PDF genérico.',
    category: 'Metodologia',
    readTime: '6 min',
    icon: Brain,
    tone: 'highlight',
    date: '10 jul 2026',
  },
  {
    title: 'Flashcards e repetição espaçada: a ciência de não esquecer',
    excerpt: 'Aprenda como a curva do esquecimento funciona e como revisar no momento certo para fixar de verdade.',
    category: 'Metodologia',
    readTime: '10 min',
    icon: BookOpen,
    tone: 'secondary',
    date: '8 jul 2026',
  },
  {
    title: 'Simulados: como simular o dia da prova sem desperdiçar tempo',
    excerpt: 'O simulado bem feito vale por uma semana de estudo solto. Veja como extrair o máximo de cada um.',
    category: 'Estratégia',
    readTime: '7 min',
    icon: Target,
    tone: 'primary',
    date: '5 jul 2026',
  },
  {
    title: 'IA na educação: o que é real e o que é hype em 2026',
    excerpt: 'Separamos o que realmente funciona de Inteligência Artificial na preparação para o ENEM.',
    category: 'Tecnologia',
    readTime: '9 min',
    icon: Sparkles,
    tone: 'accent',
    date: '2 jul 2026',
  },
];

const toneClass: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  highlight: 'bg-highlight/10 text-highlight',
  secondary: 'bg-secondary/10 text-secondary',
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="relative pt-32 pb-24">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(37,99,235,0.08), transparent 60%), radial-gradient(ellipse 60% 40% at 80% 20%, rgba(16,185,129,0.06), transparent 55%)',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-30" aria-hidden />

        <div className="container-premium">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Blog
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Conteúdo para quem leva o{' '}
              <span className="text-gradient-brand">ENEM a sério.</span>
            </h1>
            <p className="mt-5 text-lg text-foreground-muted">
              Estratégia, metodologia e tecnologia — escrito por quem já passou por isso.
            </p>
          </div>

          {/* Featured post */}
          <div className="mt-14">
            <Link
              href="#"
              className="group relative block overflow-hidden rounded-2xl border border-border/60 bg-card p-8 shadow-sm-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl-soft md:p-10"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-40 blur-3xl transition-opacity group-hover:opacity-70"
                style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.20), transparent 70%)' }}
                aria-hidden
              />
              <div className="relative grid gap-6 md:grid-cols-2 md:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Destaque
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
                    Como a TRI do ENEM realmente funciona (e como aproveitar isso)
                  </h2>
                  <p className="mt-3 text-sm text-foreground-muted">
                    Entenda por que acertar questões fáceis vale mais que arriscar as difíceis — e como a PreparaAI treina essa estratégia.
                  </p>
                  <div className="mt-5 flex items-center gap-3 text-xs text-foreground-subtle">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 8 min</span>
                    <span>·</span>
                    <span>15 jul 2026</span>
                  </div>
                </div>
                <div className="grid h-40 place-items-center rounded-xl bg-gradient-brand/10 md:h-56">
                  <TrendingUp className="h-16 w-16 text-primary/40" />
                </div>
              </div>
            </Link>
          </div>

          {/* Posts grid */}
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((post, i) => (
              <Link
                key={i}
                href="#"
                className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl-soft"
              >
                <div className={`grid h-12 w-12 place-items-center rounded-xl ${toneClass[post.tone]}`}>
                  <post.icon className="h-6 w-6" />
                </div>
                <span className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">
                  {post.category} · {post.readTime}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground-muted">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
                  <span className="text-xs text-foreground-subtle">{post.date}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Ler <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div className="mt-16">
            <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card/60 p-8 text-center backdrop-blur-sm md:p-12">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.20), transparent 70%)' }}
                aria-hidden
              />
              <h3 className="relative font-display text-2xl font-extrabold tracking-tight text-foreground">
                Receba novos artigos no e-mail
              </h3>
              <p className="relative mt-2 text-sm text-foreground-muted">
                Um artigo por semana. Sem spam, só conteúdo que melhora sua aprovação.
              </p>
              <Link
                href="/dashboard"
                className="group relative mt-6 inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02]"
              >
                Assinar newsletter
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
