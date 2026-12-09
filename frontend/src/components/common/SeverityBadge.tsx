import React from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Info,
  ShieldAlert,
} from 'lucide-react';
import type { Severity } from '@/types';
import { getSeverityMeta } from '@/lib/utils/severity';
import { cn } from '@/lib/utils/cn';

interface SeverityBadgeProps {
  severity: Severity;
  compact?: boolean;
  className?: string;
}

const ICONS: Record<Severity, React.ComponentType<{ className?: string }>> = {
  1: Info,
  2: AlertTriangle,
  3: ShieldAlert,
  4: AlertOctagon,
};

export function SeverityBadge({
  severity,
  compact = false,
  className,
}: SeverityBadgeProps) {
  const meta = getSeverityMeta(severity);
  const Icon = ICONS[severity];

  return (
    <span
      role="status"
      aria-label={meta.label}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        meta.badgeClass,
        meta.pulse && 'animate-pulse ring-2 ring-red-500/40',
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{compact ? `L${severity} ${meta.shortLabel}` : meta.label}</span>
    </span>
  );
}
