'use client';

import React from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Topbar } from '@/components/dashboard/Topbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-background-subtle">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div
        className="flex min-h-screen flex-col transition-all duration-300 ease-out"
        style={{ paddingLeft: collapsed ? '76px' : '16rem' }}
      >
        <div className="lg:hidden">
          <Topbar onMobileMenu={() => setMobileOpen(true)} collapsed={collapsed} />
        </div>
        <div className="hidden lg:block">
          <Topbar onMobileMenu={() => setMobileOpen(true)} collapsed={collapsed} />
        </div>

        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
