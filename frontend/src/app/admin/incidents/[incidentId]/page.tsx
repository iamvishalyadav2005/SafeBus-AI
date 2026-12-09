import { StagePlaceholder } from '@/components/common/StagePlaceholder';

export default function AdminIncidentDetailPage({
  params,
}: {
  params: { incidentId: string };
}) {
  return (
    <StagePlaceholder
      title={`Incident ${params.incidentId}`}
      stage="Stage 5"
      description="Incident timeline, GPS trail, evidence clip viewer, sensor snapshot, and resolution workflow."
    />
  );
}
