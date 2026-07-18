'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-border bg-card text-foreground-muted transition-all hover:border-primary/40 hover:text-primary',
        className
      )}
      aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 transition-transform group-hover:rotate-12" />
        ) : (
          <Moon className="h-4 w-4 transition-transform group-hover:-rotate-12" />
        )
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  );
}
