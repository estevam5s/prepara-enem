'use client';

import { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { NAV_LINKS } from '@/constants/landing';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className="container-premium">
        <nav
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500',
            scrolled
              ? 'glass shadow-md-soft'
              : 'border border-transparent bg-transparent'
          )}
        >
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-2.5" aria-label="PreparaAI — início">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand shadow-md-soft">
              <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/30" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Prepara<span className="text-gradient-brand">AI</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-foreground-muted transition-colors hover:bg-primary/5 hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="#"
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
            >
              Entrar
            </a>
            <a
              href="#cta"
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform hover:scale-[1.02] active:scale-95"
            >
              <span className="relative z-10">Começar grátis</span>
              <span className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-card lg:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="mt-2 rounded-2xl border border-border bg-card p-4 shadow-lg-soft lg:hidden">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-muted hover:bg-primary/5 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href="#" className="rounded-lg border border-border px-3 py-2.5 text-center text-sm font-semibold">
                Entrar
              </a>
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-gradient-brand px-3 py-2.5 text-center text-sm font-semibold text-white"
              >
                Começar grátis
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
