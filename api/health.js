/**
 * HealthMate AI — Serverless API: /api/health
 * Author  : Azis Toriq Maulana
 * Endpoint: GET /api/health
 */

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json({
    status: 'ok',
    app: 'HealthMate AI',
    author: 'Azis Toriq Maulana',
    models: [
      'gemini-2.0-flash-lite',
      'gemini-2.0-flash-001',
      'gemini-2.0-flash',
      'gemini-flash-lite-latest',
      'gemini-flash-latest',
    ],
    timestamp: new Date().toISOString(),
  });
}
