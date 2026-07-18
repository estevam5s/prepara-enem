'use client';

import Link from 'next/link';
import { FOOTER_LINKS } from '@/constants/landing';
import { Sparkles, Instagram, Youtube, Twitter, Linkedin, ArrowUp, Mail, ArrowRight } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden bg-background-subtle pt-20">
      {/* Soft gradient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37,99,235,0.06), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 100%, rgba(16,185,129,0.05), transparent 50%)',
        }}
        aria-hidden
      />

      <div className="container-premium">
        {/* Newsletter CTA card with dotted border */}
        <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card/60 p-8 backdrop-blur-sm md:p-12">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.20), transparent 70%)' }}
            aria-hidden
          />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-md">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                Receba o <span className="text-gradient-brand">plano de estudos</span> semanal
              </h3>
              <p className="mt-2 text-sm text-foreground-muted">
                Dicas, cronogramas e materiais gratuitos direto no seu e-mail. Sem spam.
              </p>
            </div>
            <form className="flex w-full max-w-md items-center gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle" />
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full rounded-xl border border-border bg-background-subtle py-3 pl-10 pr-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  aria-label="Seu e-mail"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-4 py-3 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02] active:scale-95"
              >
                Assinar
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand shadow-md-soft">
                <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                Prepara<span className="text-gradient-brand">AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground-muted">
              A plataforma definitiva para conquistar sua vaga na universidade. Estude para o ENEM com Inteligência Artificial.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-dashed border-border bg-card text-foreground-muted transition-all hover:border-primary/40 hover:text-primary"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground-subtle">
                  {title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-foreground-muted transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar with dotted border */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-dashed border-border py-8 md:flex-row">
          <p className="text-xs text-foreground-subtle">
            © {new Date().getFullYear()} PreparaAI. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-foreground-subtle">
              Feito com IA no Brasil · ENEM é marca do INEP.
            </p>
            <ThemeToggle />
            <button
              type="button"
              onClick={scrollTop}
              className="group grid h-9 w-9 place-items-center rounded-full border border-dashed border-border bg-card text-foreground-muted transition-all hover:border-primary/40 hover:text-primary"
              aria-label="Voltar ao topo"
            >
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
