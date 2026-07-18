'use client';

import React from 'react';
import { Menu, Search, Bell, Flame, ChevronDown } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

interface TopbarProps {
  onMobileMenu: () => void;
  collapsed: boolean;
}

export function Topbar({ onMobileMenu, collapsed }: TopbarProps) {
  return (
    <header
      className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur-xl md:px-6"
      style={{ transition: 'margin-left 0.3s ease' }}
    >
      {/* Mobile menu */}
      <button
        type="button"
        onClick={onMobileMenu}
        className="grid h-10 w-10 place-items-center rounded-lg border border-border text-foreground-muted hover:text-foreground lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="relative hidden flex-1 max-w-md sm:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle" />
        <input
          type="text"
          placeholder="Buscar questões, tópicos, redações..."
          className="w-full rounded-xl border border-border bg-background-subtle py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-foreground-subtle focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex flex-1 items-center justify-end gap-2 sm:flex-none">
        {/* Streak */}
        <div className="hidden items-center gap-1.5 rounded-full border border-highlight/30 bg-highlight/5 px-3 py-1.5 text-xs font-semibold text-highlight md:flex">
          <Flame className="h-4 w-4" />
          42 dias
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="relative grid h-10 w-10 place-items-center rounded-lg border border-border text-foreground-muted transition-colors hover:border-primary/30 hover:text-primary"
          aria-label="Notificações"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent ring-2 ring-card" />
        </button>

        <ThemeToggle />

        {/* User */}
        <button className="flex items-center gap-2 rounded-xl border border-border bg-card p-1.5 pr-3 transition-colors hover:border-primary/30">
          <img
            src="https://images.pexels.com/photos/5906041/pexels-photo-5906041.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop"
            alt="Marina"
            className="h-8 w-8 rounded-lg object-cover"
          />
          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-foreground">Marina C.</p>
            <p className="text-[10px] text-foreground-subtle">Premium</p>
          </div>
          <ChevronDown className="hidden h-4 w-4 text-foreground-subtle sm:block" />
        </button>
      </div>
    </header>
  );
}
