# Clinical System Architecture & Future Scope — Hridaya

## Real-Time Care Loop
```mermaid
flowchart LR
    PT[Patient Flutter App<br/>Vitals + ECG + Speech] -->|REST API| API[Express API Server]
    API --> DB[(MongoDB)]
    API --> ENG[Real-Time Alert Engine]
    ENG -->|Socket.IO Room| DOC[Doctor Dashboard<br/>Critical Alerts & Rx]
    DOC -->|Medication Updates| API
```

## Future Scope & Clinical Interoperability
- **HL7 FHIR R4 Integration:** Map `VitalReading`, `Medication`, and `EcgRecord` schemas to standard FHIR `Observation`, `MedicationRequest`, and `DiagnosticReport` resources.
- **On-Device Edge AI (TensorFlow Lite):** Run quantized 1D-CNN arrhythmia screening (AFib / PVC detection) directly inside the Flutter app before uploading flagged ECG segments.
- **BLE Medical Wearable Streaming:** Continuous background ingestion from Bluetooth Low Energy pulse oximeters and patch ECG sensors with offline SQLite queue-and-sync.
