'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { Role } from '@/types';
import { ROLE_HOME, useAuthStore } from '@/lib/store/authStore';
import { KpiSkeletonGrid, TableSkeleton } from '@/components/common/Skeletons';

interface RoleGuardProps {
  allowedRole: Role;
  children: React.ReactNode;
}

export function RoleGuard({ allowedRole, children }: RoleGuardProps) {
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);

  useEffect(() => {
    if (!hasHydrated) return;
    if (!session) {
      router.replace('/login');
      return;
    }
    if (session.role !== allowedRole) {
      router.replace('/login');
    }
  }, [hasHydrated, session, allowedRole, router]);

  if (!hasHydrated || !session || session.role !== allowedRole) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-6">
        <KpiSkeletonGrid count={3} />
        <TableSkeleton rows={4} />
      </div>
    );
  }

  return <>{children}</>;
}

export function getHomeForRole(role: Role): string {
  return ROLE_HOME[role];
}
