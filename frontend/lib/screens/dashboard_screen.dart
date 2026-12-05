import 'package:flutter/material.dart';

class DashboardScreen extends StatefulWidget {
  final String patientId;
  const DashboardScreen({super.key, required this.patientId});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int heartRate = 76;
  int spo2 = 98;
  String bp = '118/76';
  String? activeAlert;
  String transcriptPreview = 'Tap microphone to transcribe consultation notes...';

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Hridaya — Patient ${widget.patientId}')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (activeAlert != null)
            Card(
              color: Colors.red.shade50,
              child: ListTile(
                leading: const Icon(Icons.warning_amber_rounded, color: Colors.red),
                title: const Text('Critical Alert', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.red)),
                subtitle: Text(activeAlert!),
              ),
            ),
          const SizedBox(height: 8),
          Row(
            children: [
              _vitalCard('Heart Rate', '$heartRate bpm', Icons.favorite, Colors.redAccent),
              const SizedBox(width: 12),
              _vitalCard('SpO2', '$spo2%', Icons.air, Colors.teal),
            ],
          ),
          const SizedBox(height: 12),
          _vitalCard('Blood Pressure', '$bp mmHg', Icons.monitor_heart, Colors.indigo),
          const SizedBox(height: 16),
          Card(
            child: ListTile(
              leading: const Icon(Icons.upload_file),
              title: const Text('Upload ECG Waveform / PDF'),
              subtitle: const Text('Send directly to attending physician via REST + WebSocket'),
              trailing: FilledButton(
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('ECG upload queued to /api/ecg')),
                  );
                },
                child: const Text('Upload'),
              ),
            ),
          ),
          const SizedBox(height: 12),
          Card(
            child: ListTile(
              leading: const Icon(Icons.mic),
              title: const Text('Consultation Transcription'),
              subtitle: Text(transcriptPreview),
            ),
          ),
        ],
      ),
    );
  }

  Widget _vitalCard(String label, String value, IconData icon, Color color) {
    return Expanded(
      child: Card(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(icon, color: color),
              const SizedBox(height: 8),
              Text(label, style: const TextStyle(fontSize: 13, color: Colors.black54)),
              const SizedBox(height: 4),
              Text(value, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
            ],
          ),
        ),
      ),
    );
  }
}
