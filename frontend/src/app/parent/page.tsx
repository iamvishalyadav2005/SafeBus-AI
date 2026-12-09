'use client';

import React from 'react';
import { Bus, ShieldCheck } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { StatusChip } from '@/components/common/StatusChip';
import { EmptyState } from '@/components/common/EmptyState';

export default function ParentHomePage() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Bus className="h-4 w-4 text-primary" aria-hidden="true" />
              Bus #17 • Aarav Sharma
            </CardTitle>
            <StatusChip status="active" />
          </div>
          <CardDescription>
            Parent PWA shell ready (Stage 1). Live ETA and map arrive in Stage 6.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
          <span>Role guard active for parent@safebus.demo</span>
        </CardContent>
      </Card>

      <EmptyState
        title="Parent Live Feed Pending Stage 2 &amp; Stage 6"
        description="Once the mock simulator and Parent PWA views are built, live boarding timestamps, safety checklist, and emergency alert cards will render here."
      />
    </div>
  );
}
