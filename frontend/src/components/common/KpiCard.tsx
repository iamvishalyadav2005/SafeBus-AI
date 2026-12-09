import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';

type KpiTone = 'blue' | 'emerald' | 'amber' | 'red';

const TONE_CLASSES: Record<KpiTone, string> = {
  blue: 'bg-blue-500/12 text-blue-600 dark:text-blue-400 border-blue-500/25',
  emerald:
    'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  amber:
    'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25',
  red: 'bg-red-500/12 text-red-600 dark:text-red-400 border-red-500/25',
};

interface KpiCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  tone?: KpiTone;
  className?: string;
}

export function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'blue',
  className,
}: KpiCardProps) {
  return (
    <Card className={cn('transition-all hover:border-primary/40', className)}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </span>
          <span className={cn('rounded-xl border p-2', TONE_CLASSES[tone])}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <div className="mt-3">
          <div className="font-mono text-2xl font-bold tracking-tight text-foreground">
            {value}
          </div>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
