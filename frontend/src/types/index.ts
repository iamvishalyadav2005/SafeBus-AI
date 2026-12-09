export type Role = 'admin' | 'parent' | 'driver';
export type Severity = 1 | 2 | 3 | 4;
export type IncidentStatus = 'open' | 'investigating' | 'resolved';

export type EventType =
  | 'STUDENT_BOARDED'
  | 'STUDENT_EXITED'
  | 'BUS_ARRIVING'
  | 'ROUTE_DEVIATION'
  | 'UNEXPECTED_STOP'
  | 'SPEEDING'
  | 'DRIVER_DROWSY'
  | 'DRIVER_DISTRACTED'
  | 'DRIVER_UNAUTHORIZED'
  | 'DRIVER_NOT_VISIBLE'
  | 'STUDENT_FALL'
  | 'POSSIBLE_ALTERCATION'
  | 'UNKNOWN_PERSON_ON_BOARD'
  | 'STUDENT_LEFT_ON_BUS'
  | 'DOOR_OPENED_WHILE_MOVING'
  | 'IMPACT_DETECTED'
  | 'PANIC_BUTTON'
  | 'CAMERA_OFFLINE';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface Bus {
  id: string;
  number: string;
  plate: string;
  routeId: string;
  driverId: string;
  capacity: number;
  status: 'active' | 'idle' | 'alert' | 'offline';
}

export interface BusTelemetry {
  busId: string;
  ts: string;
  position: LatLng;
  speedKmh: number;
  heading: number;
  studentsOnBoard: number;
  onRoute: boolean;
  deviationMeters: number;
  nextStopId?: string;
  etaMinutes?: number;
  accel?: { x: number; y: number; z: number };
  doorOpen: boolean;
  gpsQuality: 'good' | 'weak' | 'none';
}

export interface SafetyEvent {
  id: string;
  busId: string;
  tripId: string;
  type: EventType;
  severity: Severity;
  confidence?: number;
  ts: string;
  position?: LatLng;
  studentId?: string;
  trackId?: number;
  clipUrl?: string;
  meta?: Record<string, unknown>;
  acknowledged: boolean;
}

export interface IncidentNote {
  id: string;
  author: string;
  text: string;
  ts: string;
}

export interface IncidentResolution {
  cause: string;
  action: string;
  resolvedAt: string;
}

export interface Incident {
  id: string;
  eventIds: string[];
  busId: string;
  type: EventType;
  severity: Severity;
  ts: string;
  position?: LatLng;
  status: IncidentStatus;
  assigneeId?: string;
  notes: IncidentNote[];
  resolution?: IncidentResolution;
}

export interface Student {
  id: string;
  name: string;
  className: string;
  parentId: string;
  busId: string;
  stopId: string;
  consent: 'granted' | 'pending' | 'revoked';
  faceEnrolled: boolean;
}

export interface Driver {
  id: string;
  name: string;
  licenseNo: string;
  phone: string;
  busId: string;
  shift: string;
  enrolled: boolean;
  avgAttentionScore: number;
  warningCount: number;
}

export interface DriverMonitoring {
  busId: string;
  verified: boolean;
  attentionScore: number;
  perclos: number;
  blinkRate: number;
  yawnCount: number;
  headDirection: 'forward' | 'left' | 'right' | 'down';
  status: 'alert' | 'caution' | 'critical';
}

export interface RouteStop {
  id: string;
  name: string;
  position: LatLng;
  seq: number;
  scheduledTime: string;
}

export interface Route {
  id: string;
  name: string;
  path: LatLng[];
  corridorMeters: number;
  stops: RouteStop[];
}

export interface AuditEntry {
  id: string;
  userId: string;
  action: string;
  target: string;
  ts: string;
  reason?: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: Role;
}
