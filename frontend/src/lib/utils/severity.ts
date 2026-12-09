import type { Severity } from '@/types';

export interface SeverityMeta {
  level: Severity;
  label: string;
  shortLabel: string;
  badgeClass: string;
  dotClass: string;
  pulse: boolean;
}

export const SEVERITY_META: Record<Severity, SeverityMeta> = {
  1: {
    level: 1,
    label: 'Level 1 • Info',
    shortLabel: 'Info',
    badgeClass:
      'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/35',
    dotClass: 'bg-blue-500',
    pulse: false,
  },
  2: {
    level: 2,
    label: 'Level 2 • Warning',
    shortLabel: 'Warning',
    badgeClass:
      'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40',
    dotClass: 'bg-amber-500',
    pulse: false,
  },
  3: {
    level: 3,
    label: 'Level 3 • Critical',
    shortLabel: 'Critical',
    badgeClass:
      'bg-orange-600/15 text-orange-800 dark:text-orange-300 border-orange-500/45',
    dotClass: 'bg-orange-500',
    pulse: false,
  },
  4: {
    level: 4,
    label: 'Level 4 • Emergency',
    shortLabel: 'Emergency',
    badgeClass:
      'bg-red-600/20 text-red-800 dark:text-red-200 border-red-500/60',
    dotClass: 'bg-red-500',
    pulse: true,
  },
};

export function getSeverityMeta(severity: Severity): SeverityMeta {
  return SEVERITY_META[severity];
}
