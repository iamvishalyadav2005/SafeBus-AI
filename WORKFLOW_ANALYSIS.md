# SafeBus AI — Complete System Workflow & Architecture Analysis

## 1. Executive Summary & Architectural Thesis
**SafeBus AI** shifts school transportation from passive GPS tracking to an **Edge-AI + IoT Multimodal Safety Ecosystem**. Its defining architectural decision is **Edge-First Inference**: raw video and high-frequency sensor streams are processed locally on the bus edge unit (e.g., Jetson / Raspberry Pi + accelerator), transmitting **only structured events, anonymized tracking metadata, telemetry, and short event-triggered clips** to the cloud. This solves four real-world constraints simultaneously:
1. **Latency:** Sub-second local alerts for driver drowsiness, falls, or physical altercations even in cellular dead zones.
2. **Bandwidth:** Eliminates continuous multi-camera 4G/5G video streaming costs.
3. **Privacy:** Avoids uploading continuous footage of minors or storing raw biometric media in the cloud.
4. **Resilience:** Edge node buffers events locally during connectivity drops and syncs upon reconnection.

---

## 2. End-to-End Operational Workflow (5 Phases)

### Phase A — Pre-Trip Ignition & Driver Verification (`AI-3`)
1. **Driver Authentication Gate:** Cabin driver camera captures frame -> Face Detection -> Face Embedding compared against locally cached Authorized Driver Registry + Shift/Bus/Route assignment.
2. **Decision Branch:**
   - **Verified:** Ignition/trip status becomes `AUTHORIZED`; shift begins.
   - **Unrecognized / Mismatched Shift:** Local warning + immediate **Level 3 Critical Alert** sent to School Command Center.

### Phase B — Student Boarding & Digital Chain of Custody (`AI-1`)
1. **Door Sensor Trigger + Entry Camera:** When the bus door opens at a stop, the entry camera activates face detection & recognition against the bus's authorized student manifest (using encrypted embeddings, not raw photo storage).
2. **Temporary Track Binding:** Upon verification, the system logs `Timestamp + Bus ID + Stop + Student ID` and binds the student to an ephemeral **Track ID** (`Student A -> Track 01`) for in-cabin monitoring.
3. **Notification Dispatch:** Cloud Alert Engine pushes a **Level 1 Informational** event to the Parent App (e.g., `07:42 AM — Aarav boarded Bus #17`).
4. **Alighting & End-of-Route Sweep:** Exit recognition records alighting (`08:16 AM — Aarav exited Bus #17`). At route completion, Cabin CV checks for any remaining Track IDs or occupied seats to prevent **forgotten-child incidents**.

### Phase C — In-Transit Multimodal Monitoring (`AI-2`, `AI-3`, `AI-4`)
Three parallel pipelines run continuously on the Edge Device:
- **`AI-2` Cabin Behavior Intelligence:**
  `Frame -> Person Detection -> Multi-Object Tracking -> Pose Estimation -> Temporal Action Model -> Observable Event Classification`
  Detects observable safety events (falling, lying on floor, fighting/pushing, restricted-zone entry, abnormal crowding, post-route occupancy) without claiming psychological intent.
- **`AI-3` Driver Attention & Impairment Risk:**
  `Driver Cam (EAR / Blink Rate / Head Pose / Yawn / Gaze) + Vehicle Telemetry (Steering, Harsh Braking, Lane Deviation, Optional Breathalyzer) -> Composite Impairment Risk Score`
  Reports objective **attention/impairment risk anomalies** rather than unverified medical/legal claims.
- **`AI-4` Mobility & Geofencing:**
  `GPS Telemetry (Lat/Lng, Speed, Heading) -> Corridor Polygon Check -> ETA & Stop Reconciliation`
  Triggers **Level 2 Warning** if the bus exits the approved corridor, misses stops, or halts unexpectedly.

### Phase D — Sensor Fusion & Tiered Alert Engine (`AI-5`)
All 5 subsystem signals converge in the **Safety Intelligence Fusion Engine**:
- **Level 1 (Informational):** Routine boarding/alighting, trip start/end -> *Parent App + Log*.
- **Level 2 (Warning):** Geofence deviation (>150 m), minor speed/delay, mild driver distraction -> *Admin Dashboard + Driver Audio Cue*.
- **Level 3 (Critical):** Physical altercation, student fall, unauthorized driver, elevated impairment risk -> *Admin Command Center + Instant Incident Creation + Event Clip Capture*.
- **Level 4 (Emergency):** Sensor-fused severe impact (Accelerometer + Tilt + Sudden Halt + SOS button / Driver incapacitation) -> *Command Center Emergency Lock + Parent Emergency Alert + Emergency Services Escalation*.

### Phase E — Incident Management & AI Video Search
1. Every Level 2–4 event automatically spawns a structured **Incident Record** (`Incident ID, Bus ID, Timestamp, GPS, Severity, Affected Track/Student, Camera Clip Ref, Status`).
2. School administrators triage incidents through a deterministic lifecycle: `Open -> Investigating -> Resolved`.
3. **AI-Based Event Search:** Natural-language queries (e.g., *"Show incidents involving Bus 17 between 8:00 and 8:30"*) query indexed event metadata + embeddings rather than scrubbing raw CCTV timelines.

---

## 3. Architectural Gaps & Academic Prototype Recommendations
1. **Offline Resilience Buffer:** Add a local SQLite/Redis store-and-forward queue on the Edge Device so events generated in cellular dead zones replay in timestamp order.
2. **Privacy-by-Design Controls:** Store mathematical face embeddings with salted hashes, auto-purge ephemeral cabin Track IDs upon route completion, and restrict raw event clip playback to role-based admin audit logs.
3. **False-Positive Debouncing:** Require temporal persistence (e.g., `N` consecutive frames or multi-sensor corroboration) before escalating Level 3/4 alerts to prevent alert fatigue.
4. **Hardware-in-the-Loop Simulation:** For the capstone demo, a single-bus edge simulator streaming live telemetry/events over WebSockets to the Cloud Backend and React Command Center cleanly proves fleet scalability.
