import { StagePlaceholder } from '@/components/common/StagePlaceholder';

export default function AdminBusDetailPage({
  params,
}: {
  params: { busId: string };
}) {
  return (
    <StagePlaceholder
      title={`Bus Detail • ${params.busId}`}
      stage="Stage 4"
      description="Six-tab operational view: Overview, Students, Driver Monitoring, On-Demand Cameras, IMU/IoT Sensors, and Events."
    />
  );
}
