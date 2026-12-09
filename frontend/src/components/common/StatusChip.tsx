import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  MinusCircle,
  Radio,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type ChipStatus =
  | 'active'
  | 'idle'
  | 'alert'
  | 'offline'
  | 'open'
  | 'investigating'
  | 'resolved'
  | 'granted'
  | 'pending'
  | 'revoked'
  | 'verified'
  | 'unverified';

const STATUS_CONFIG: Record<
  ChipStatus,
  {
    label: string;
    classes: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  active: {
    label: 'Active',
    classes:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
    icon: Radio,
  },
  idle: {
    label: 'Idle',
    classes:
      'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/35',
    icon: Clock,
  },
  alert: {
    label: 'Alert',
    classes:
      'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40',
    icon: AlertCircle,
  },
  offline: {
    label: 'Offline',
    classes: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/35',
    icon: MinusCircle,
  },
  open: {
    label: 'Open',
    classes: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/40',
    icon: AlertCircle,
  },
  investigating: {
    label: 'Investigating',
    classes:
      'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40',
    icon: Eye,
  },
  resolved: {
    label: 'Resolved',
    classes:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
    icon: CheckCircle2,
  },
  granted: {
    label: 'Granted',
    classes:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
    icon: ShieldCheck,
  },
  pending: {
    label: 'Pending',
    classes:
      'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40',
    icon: Clock,
  },
  revoked: {
    label: 'Revoked',
    classes: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/35',
    icon: XCircle,
  },
  verified: {
    label: 'Verified',
    classes:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
    icon: ShieldCheck,
  },
  unverified: {
    label: 'Unverified',
    classes: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/35',
    icon: XCircle,
  },
};

interface StatusChipProps {
  status: ChipStatus;
  className?: string;
}

export function StatusChip({ status, className }: StatusChipProps) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        cfg.classes,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{cfg.label}</span>
    </span>
  );
}
