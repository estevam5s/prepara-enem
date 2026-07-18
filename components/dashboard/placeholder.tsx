'use client';

import React from 'react';
import { PageHeader, StaggerGroup, StaggerItem } from '@/components/dashboard/shared';
import { Construction } from 'lucide-react';

interface PlaceholderProps {
  title: string;
  subtitle: string;
  icon?: React.ElementType;
}

export function RoutePlaceholder({ title, subtitle, icon: Icon = Construction }: PlaceholderProps) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={subtitle} />
      <StaggerGroup className="grid place-items-center py-20">
        <StaggerItem>
          <div className="flex flex-col items-center text-center">
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-primary/10 text-primary">
              <Icon className="h-10 w-10" />
            </div>
            <p className="mt-6 font-display text-lg font-bold text-foreground">Em construção</p>
            <p className="mt-2 max-w-sm text-sm text-foreground-muted">
              Esta seção está sendo preparada com a mesma qualidade da plataforma. Volte em breve.
            </p>
          </div>
        </StaggerItem>
      </StaggerGroup>
    </div>
  );
}
