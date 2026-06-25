'use client';

import { Bell, Search } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="h-14 md:h-16 border-b border-border bg-card flex items-center justify-between px-4 md:px-6">
      <h2 className="font-display font-semibold text-ink text-base md:text-lg">{title}</h2>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Search - hidden on mobile */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 text-sm bg-muted rounded-lg border-0 focus:ring-2 focus:ring-blue/20 focus:outline-none w-64"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate hover:text-ink hover:bg-muted rounded-lg transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose rounded-full" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 border-l border-border">
          <div className="w-8 h-8 bg-blue/10 rounded-full flex items-center justify-center">
            <span className="text-blue font-medium text-sm">S</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-ink">Sufyan</p>
            <p className="text-xs text-slate">Frontend Dev</p>
          </div>
        </div>
      </div>
    </header>
  );
}
