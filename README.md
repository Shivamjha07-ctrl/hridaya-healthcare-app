# Hridaya — Full-Stack Remote Patient Monitoring & Healthcare Application

![Flutter](https://img.shields.io/badge/Frontend-Flutter-02569B.svg)
![Node.js](https://img.shields.io/badge/Backend-Express%20%2B%20Socket.IO-339933.svg)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

A full-stack remote healthcare monitoring platform built with **Flutter**, **Node.js / Express**, **MongoDB**, and **Socket.IO WebSockets** for real-time patient-doctor collaboration—authored by **Shivam Kumar Jha** (`Shivamjha07-ctrl`).

> *Note: This repository is a clean, self-contained portfolio architecture demonstrating the features contributed to clinical healthcare deployment workflows (vitals charts, ECG uploads, conversation transcription, medication tracking, and real-time critical alerts) without any private patient or institutional clinical data.*

## Architecture & Features
- **Flutter Mobile Client (`frontend/`):**
  - Live vitals dashboard (Heart Rate, SpO2, Systolic/Diastolic BP) with interactive trend charts.
  - ECG waveform/PDF upload interface with automatic metadata submission.
  - Patient-doctor consultation speech-to-text transcription workflow.
  - Real-time critical alert banners driven by WebSocket events.
- **Express + MongoDB + Socket.IO Backend (`backend/`):**
  - RESTful APIs for `/api/vitals`, `/api/ecg`, `/api/alerts`, `/api/medications`, and `/api/transcriptions`.
  - Real-time `alertEngine.js` evaluating incoming vitals against clinical safety thresholds (e.g., $\text{SpO}_2 < 92\%$, $\text{HR} > 120$ or $< 45\text{ bpm}$, $\text{SBP} \ge 160\text{ mmHg}$) and pushing instant alerts over patient-doctor WebSocket rooms.

## Quick Start (Backend)
```bash
cd backend
cp .env.example .env
npm install
npm start
```
Or launch MongoDB + Backend together with Docker:
```bash
docker compose up --build
```

## Author
**Shivam Kumar Jha** — B.Tech. ECE, Birla Institute of Technology, Mesra  
GitHub: [@Shivamjha07-ctrl](https://github.com/Shivamjha07-ctrl) | Email: `jhas5984@gmail.com`
