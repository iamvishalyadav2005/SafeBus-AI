'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  Bell,
  Bus,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  Route,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { RoleGuard } from '@/components/common/RoleGuard';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/lib/store/authStore';
import { cn } from '@/lib/utils/cn';

const ADMIN_NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/live-map', label: 'Live Map', icon: Map },
  { href: '/admin/buses', label: 'Buses', icon: Bus },
  { href: '/admin/incidents', label: 'Incidents', icon: ShieldAlert },
  { href: '/admin/students', label: 'Students', icon: GraduationCap },
  { href: '/admin/drivers', label: 'Drivers', icon: UserCheck },
  { href: '/admin/routes', label: 'Routes & Stops', icon: Route },
  { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { href: '/admin/audit-log', label: 'Audit Log', icon: ClipboardList },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const logout = useAuthStore((s) => s.logout);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLogout = () => {
    logout();
    toast.info('Signed out');
    router.replace('/login');
  };

  const navContent = (
    <nav aria-label="Admin navigation" className="flex-1 space-y-1 px-3 py-4">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileNavOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <RoleGuard allowedRole="admin">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card/80 backdrop-blur-md lg:flex">
          <div className="flex h-16 items-center gap-3 border-b border-border px-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight">SafeBus AI</div>
              <div className="text-[11px] text-muted-foreground">
                Transport Control
              </div>
            </div>
          </div>
          {navContent}
          <div className="border-t border-border p-4 text-xs text-muted-foreground">
            <div>Stage 1 • Foundation</div>
            <div className="mt-0.5 font-mono text-[11px]">
              Data Source: Mock Layer
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileNavOpen ? (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/60"
              onClick={() => setMobileNavOpen(false)}
            />
            <aside className="relative z-10 flex w-64 flex-col border-r border-border bg-card">
              <div className="flex h-16 items-center justify-between border-b border-border px-4">
                <span className="text-sm font-bold">SafeBus AI</span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileNavOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              {navContent}
            </aside>
          </div>
        ) : null}

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-card/75 px-4 backdrop-blur-md lg:px-6">
            <div className="flex flex-1 items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation menu"
                onClick={() => setMobileNavOpen(true)}
              >
                <Menu className="h-4 w-4" />
              </Button>

              <div className="relative w-full max-w-md">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  ref={searchInputRef}
                  type="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  aria-label="Global search"
                  placeholder="Search bus, student, incident ID... (press /)"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Notifications"
                onClick={() =>
                  toast.info('Live notifications stream arrives in Stage 2 & Stage 4.')
                }
              >
                <Bell className="h-4 w-4" />
              </Button>
              <ThemeToggle />
              <div className="hidden items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-1.5 text-xs sm:flex">
                <span className="font-medium text-foreground">
                  {session?.name ?? 'Admin'}
                </span>
                <span className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-[10px] uppercase text-primary">
                  {session?.role}
                </span>
              </div>
              <Button
                variant="outline"
                size="icon"
                aria-label="Sign out"
                title="Sign out"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </header>

          <main className="flex-1 p-4 lg:p-6">{children}</main>
        </div>
      </div>
    </RoleGuard>
  );
}
