'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ROLE_HOME, useAuthStore } from '@/lib/store/authStore';
import { KpiSkeletonGrid } from '@/components/common/Skeletons';

export default function HomePage() {
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);

  useEffect(() => {
    if (!hasHydrated) return;
    if (session) {
      router.replace(ROLE_HOME[session.role]);
    } else {
      router.replace('/login');
    }
  }, [hasHydrated, session, router]);

  return (
    <main className="mx-auto max-w-5xl p-8">
      <KpiSkeletonGrid count={3} />
    </main>
  );
}
