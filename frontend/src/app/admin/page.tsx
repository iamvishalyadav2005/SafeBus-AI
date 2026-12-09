'use client';

import React from 'react';
import {
  Bus,
  Compass,
  Eye,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { KpiCard } from '@/components/common/KpiCard';
import { SeverityBadge } from '@/components/common/SeverityBadge';
import { StatusChip } from '@/components/common/StatusChip';
import { EmptyState } from '@/components/common/EmptyState';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          School Transport Command Center
        </h1>
        <p className="text-xs text-muted-foreground">
          Stage 1 Foundation active — role guard, light/dark theme, layout shell, and shared primitives verified.
        </p>
      </div>

      {/* KPI Preview */}
      <section
        aria-label="Fleet summary KPIs"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <KpiCard
          title="Active Buses"
          value="0 / 8"
          subtitle="Awaiting Stage 2 simulator"
          icon={Bus}
          tone="blue"
        />
        <KpiCard
          title="Students On Board"
          value="0"
          subtitle="Mock feed connects in Stage 2"
          icon={Users}
          tone="emerald"
        />
        <KpiCard
          title="Active Alerts"
          value="0"
          subtitle="Level 1-4 alert stream"
          icon={ShieldAlert}
          tone="red"
        />
        <KpiCard
          title="Route Deviations"
          value="0"
          subtitle="Geofence monitor"
          icon={Compass}
          tone="amber"
        />
        <KpiCard
          title="Driver Warnings"
          value="0"
          subtitle="Attention indicators"
          icon={Eye}
          tone="amber"
        />
      </section>

      {/* Shared Primitives Verification */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Severity &amp; Status Primitives</CardTitle>
            <CardDescription>
              Consistent accessible badges using icons + text + semantic color.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <SeverityBadge severity={1} />
              <SeverityBadge severity={2} />
              <SeverityBadge severity={3} />
              <SeverityBadge severity={4} />
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusChip status="active" />
              <StatusChip status="alert" />
              <StatusChip status="open" />
              <StatusChip status="investigating" />
              <StatusChip status="resolved" />
              <StatusChip status="granted" />
              <StatusChip status="revoked" />
            </div>
          </CardContent>
        </Card>

        <EmptyState
          title="Live Simulator Not Started Yet (Stage 2)"
          description="Stage 1 establishes the Next.js 14+ TypeScript foundation, auth/role guards, themes, and navigation shells. Proceed to Stage 2 to activate seed data, mockAdapter, and the live bus simulator."
        />
      </div>
    </div>
  );
}
