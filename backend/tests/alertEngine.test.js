const assert = require("assert");
const { evaluateVitals } = require("../services/alertEngine");

// Normal vitals -> zero alerts
const normal = evaluateVitals({ heartRate: 74, spo2: 98, systolicBp: 118, diastolicBp: 76 });
assert.strictEqual(normal.length, 0, "Expected 0 alerts for normal vitals");

// Critical hypoxia + tachycardia + hypertension -> 3 alerts
const critical = evaluateVitals({ heartRate: 138, spo2: 87, systolicBp: 175, diastolicBp: 105 });
assert.strictEqual(critical.length, 3, "Expected 3 alerts for critical vitals");
assert.ok(critical.some((a) => a.metric === "SpO2" && a.severity === "CRITICAL"));
assert.ok(critical.some((a) => a.metric === "HeartRate" && a.severity === "CRITICAL"));
assert.ok(critical.some((a) => a.metric === "BloodPressure" && a.severity === "HIGH"));

console.log("[PASS] Hridaya backend alertEngine unit tests passed!");
