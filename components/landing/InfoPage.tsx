'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface InfoSection {
  heading?: string;
  body?: string;
  list?: string[];
}

export interface InfoPageData {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: InfoSection[];
  cta?: { title: string; subtitle: string; button: string; href: string };
}

interface InfoPageProps {
  data: InfoPageData;
  children?: React.ReactNode;
}

export function InfoPage({ data, children }: InfoPageProps) {
  return (
    <>
      <Navbar />
      <main className="relative pt-32 pb-24">
        {/* Background */}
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
          {/* Hero */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              {data.eyebrow}
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {data.title}
            </h1>
            <p className="mt-5 text-lg text-foreground-muted">{data.subtitle}</p>
          </div>

          {/* Custom content (e.g. blog list, simulado) */}
          {children}

          {/* Sections */}
          <div className="mx-auto mt-16 max-w-3xl space-y-12">
            {data.sections.map((section, i) => (
              <article key={i} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 font-display text-sm font-bold text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {section.heading && (
                    <h2 className="font-display text-xl font-bold tracking-tight text-foreground md:text-2xl">
                      {section.heading}
                    </h2>
                  )}
                </div>
                {section.body && (
                  <p className="mt-4 text-base leading-relaxed text-foreground-muted">{section.body}</p>
                )}
                {section.list && (
                  <ul className="mt-4 space-y-2.5">
                    {section.list.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-foreground-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          {/* CTA */}
          {data.cta && (
            <div className="mx-auto mt-16 max-w-3xl">
              <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card/60 p-8 text-center backdrop-blur-sm md:p-12">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-3xl"
                  style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.20), transparent 70%)' }}
                  aria-hidden
                />
                <h3 className="relative font-display text-2xl font-extrabold tracking-tight text-foreground">
                  {data.cta.title}
                </h3>
                <p className="relative mt-2 text-sm text-foreground-muted">{data.cta.subtitle}</p>
                <Link
                  href={data.cta.href}
                  className="group relative mt-6 inline-flex items-center gap-1.5 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md-soft transition-transform hover:scale-[1.02] active:scale-95"
                >
                  {data.cta.button}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
