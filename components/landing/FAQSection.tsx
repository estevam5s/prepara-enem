'use client';

import { FAQ } from '@/constants/landing';
import { Reveal } from './Reveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function FAQSection() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="container-premium">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal as="span" className="eyebrow">
              FAQ
            </Reveal>
            <Reveal as="h2" delay={80} className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Perguntas
              <br />
              <span className="text-gradient-brand">frequentes.</span>
            </Reveal>
            <Reveal as="p" delay={160} className="mt-5 text-base text-foreground-muted">
              Tudo o que você precisa saber antes de começar. Não encontrou sua resposta? Fale com nosso time.
            </Reveal>
            <Reveal delay={220}>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/30 hover:shadow-md-soft"
              >
                Falar com o time
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <Accordion type="single" collapsible className="space-y-3">
                {FAQ.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="overflow-hidden rounded-2xl border border-border/60 bg-card px-5 shadow-sm-soft transition-colors data-[state=open]:border-primary/30"
                  >
                    <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-relaxed text-foreground-muted">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
