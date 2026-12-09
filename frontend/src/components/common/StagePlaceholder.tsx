import React from 'react';
import { EmptyState } from '@/components/common/EmptyState';

export function StagePlaceholder({
  title,
  stage,
  description,
}: {
  title: string;
  stage: string;
  description: string;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-xs text-muted-foreground">Scheduled for {stage}</p>
      </div>
      <EmptyState title={`${title} (${stage})`} description={description} />
    </div>
  );
}
