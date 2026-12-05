require("dotenv").config();
const http = require("http");
const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");
const { Server } = require("socket.io");

const VitalReading = require("./models/VitalReading");
const Medication = require("./models/Medication");
const EcgRecord = require("./models/EcgRecord");
const { evaluateVitals } = require("./services/alertEngine");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CORS_ORIGIN || "*" },
});

app.use(cors());
app.use(express.json());

const upload = multer({ dest: path.join(__dirname, "uploads") });

// Socket.IO rooms for real-time patient-doctor exchange
io.on("connection", (socket) => {
  socket.on("join_patient_room", (patientId) => {
    socket.join(`patient:${patientId}`);
  });
  socket.on("doctor_note", ({ patientId, text }) => {
    io.to(`patient:${patientId}`).emit("doctor_note", { text, timestamp: new Date().toISOString() });
  });
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "hridaya-backend" }));

// Vitals ingestion + real-time critical alert push
app.post("/api/vitals", async (req, res) => {
  try {
    const reading = await VitalReading.create(req.body);
    const alerts = evaluateVitals(req.body);
    io.to(`patient:${reading.patientId}`).emit("vital_update", reading);
    if (alerts.length > 0) {
      io.to(`patient:${reading.patientId}`).emit("critical_alert", {
        patientId: reading.patientId,
        alerts,
        recordedAt: reading.recordedAt,
      });
    }
    res.status(201).json({ reading, alerts });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/vitals/:patientId", async (req, res) => {
  const readings = await VitalReading.find({ patientId: req.params.patientId })
    .sort({ recordedAt: -1 })
    .limit(100);
  res.json(readings);
});

// ECG Upload endpoint
app.post("/api/ecg", upload.single("ecgFile"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Missing ecgFile upload" });
    const record = await EcgRecord.create({
      patientId: req.body.patientId,
      filePath: req.file.path,
      notes: req.body.notes || "",
    });
    io.to(`patient:${record.patientId}`).emit("ecg_uploaded", record);
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Medications exchange
app.post("/api/medications", async (req, res) => {
  try {
    const med = await Medication.create(req.body);
    io.to(`patient:${med.patientId}`).emit("medication_updated", med);
    res.status(201).json(med);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/medications/:patientId", async (req, res) => {
  const meds = await Medication.find({ patientId: req.params.patientId, active: true });
  res.json(meds);
});

// Conversation transcription relay
app.post("/api/transcriptions", (req, res) => {
  const { patientId, speaker, transcript } = req.body;
  const payload = { patientId, speaker, transcript, timestamp: new Date().toISOString() };
  io.to(`patient:${patientId}`).emit("conversation_transcript", payload);
  res.status(201).json(payload);
});

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hridaya";

if (require.main === module) {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      server.listen(PORT, () => console.log(`Hridaya backend running on port ${PORT}`));
    })
    .catch((err) => {
      console.error("MongoDB connection failed:", err.message);
      process.exit(1);
    });
}

module.exports = { app, server };
