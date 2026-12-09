'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Bus, LogOut, ShieldCheck } from 'lucide-react';
import { RoleGuard } from '@/components/common/RoleGuard';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/lib/store/authStore';

export default function DriverPage() {
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);
  const session = useAuthStore((s) => s.session);

  return (
    <RoleGuard allowedRole="driver">
      <div className="mx-auto max-w-lg space-y-5 p-4">
        <header className="flex items-center justify-between rounded-xl border border-border bg-card/85 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <Bus className="h-5 w-5 text-primary" aria-hidden="true" />
            <div>
              <div className="text-sm font-bold">SafeBus Driver</div>
              <div className="text-xs text-muted-foreground">
                {session?.name ?? 'Driver'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              aria-label="Sign out"
              onClick={() => {
                logout();
                router.replace('/login');
              }}
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-500" aria-hidden="true" />
              Driver Screen Foundation Ready
            </CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="Driver Trip Controls Arrive in Stage 7"
              description="Start/End trip, next-stop list, attention warning banner, and emergency panic confirmation will be implemented in Stage 7."
            />
          </CardContent>
        </Card>
      </div>
    </RoleGuard>
  );
}
