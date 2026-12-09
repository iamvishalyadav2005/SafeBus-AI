'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  Home,
  LogOut,
  MapPin,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import { RoleGuard } from '@/components/common/RoleGuard';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/lib/store/authStore';
import { cn } from '@/lib/utils/cn';

const PARENT_TABS = [
  { href: '/parent', label: 'Home', icon: Home },
  { href: '/parent/map', label: 'Map', icon: MapPin },
  { href: '/parent/notifications', label: 'Alerts', icon: Bell },
  { href: '/parent/child', label: 'Child', icon: User },
  { href: '/parent/settings', label: 'Settings', icon: Settings },
];

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    logout();
    toast.info('Signed out');
    router.replace('/login');
  };

  return (
    <RoleGuard allowedRole="parent">
      <div className="mx-auto flex min-h-screen max-w-md flex-col border-x border-border/50 bg-background/60 backdrop-blur-sm">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-card/85 px-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight">SafeBus Parent</div>
              <div className="text-[10px] text-muted-foreground">
                Mobile PWA Shell
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              aria-label="Sign out"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 pb-24">{children}</main>

        {/* Bottom Tab Bar (Large Touch Targets) */}
        <nav
          aria-label="Parent mobile navigation"
          className="fixed bottom-0 left-1/2 z-30 grid w-full max-w-md -translate-x-1/2 grid-cols-5 border-t border-border bg-card/95 backdrop-blur-md"
        >
          {PARENT_TABS.map((tab) => {
            const Icon = tab.icon;
            const active =
              tab.href === '/parent'
                ? pathname === '/parent'
                : pathname.startsWith(tab.href);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  'flex min-h-[56px] flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </RoleGuard>
  );
}
