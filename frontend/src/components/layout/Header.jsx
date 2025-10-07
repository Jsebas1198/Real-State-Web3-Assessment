import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Package, BarChart3 } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Header() {
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Items', icon: Package },
    { to: '/stats', label: 'Statistics', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-8 flex items-center space-x-2">
          <Package className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">Real Estate Web3</span>
        </div>
        
        <nav className="flex items-center space-x-6 text-sm font-medium" role="navigation" aria-label="Main navigation">
          {navItems.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center space-x-2 transition-colors hover:text-primary",
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground"
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
