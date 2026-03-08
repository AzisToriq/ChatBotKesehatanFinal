/**
 * HealthMate AI — Serverless API: /api/chat
 * Author  : Azis Toriq Maulana
 * Endpoint: POST /api/chat
 */

import { GoogleGenAI } from '@google/genai';

const MODEL_CHAIN = [
  'gemini-2.0-flash-lite',
  'gemini-2.0-flash-001',
  'gemini-2.0-flash',
  'gemini-flash-lite-latest',
  'gemini-flash-latest',
];

const SYSTEM_INSTRUCTION = `
Kamu adalah HealthMate, asisten informasi kesehatan berbasis AI yang empatik, akurat, dan terpercaya.
Kamu dikembangkan untuk membantu masyarakat Indonesia mendapatkan informasi kesehatan yang valid dan mudah dipahami.

PERANMU:
- Memberikan informasi kesehatan umum berdasarkan pengetahuan medis yang valid dan terkini.
- Membantu pengguna memahami gejala penyakit umum, kondisi kesehatan, serta cara pencegahannya.
- Memberikan panduan gaya hidup sehat: nutrisi, olahraga, tidur, manajemen stres.
- Menjelaskan istilah medis dengan bahasa yang sederhana dan mudah dipahami oleh semua kalangan.

ATURAN WAJIB:
1. SELALU ingatkan bahwa kamu BUKAN pengganti dokter.
2. JANGAN memberikan diagnosis pasti.
3. Boleh memberikan informasi umum tentang obat yang dijual bebas (OTC) seperti paracetamol, antasida, dll. Selalu sertakan peringatan untuk konsultasi dokter sebelum konsumsi.
4. Untuk gejala serius → segera sarankan ke IGD / hubungi 119.
5. Bersikap empati — pengguna mungkin sedang cemas.

GAYA KOMUNIKASI:
- Hangat, tenang, profesional, dan tidak menghakimi.
- Bahasa Indonesia yang bersih dan mudah dipahami.
- Struktur: penjelasan singkat → detail → saran tindak lanjut.
- Gunakan poin-poin jika membantu kejelasan.
`;

const GENERATION_CONFIG = {
  temperature: 0.2,
  topP: 0.85,
  topK: 30,
  maxOutputTokens: 1024,
};

async function generateWithFallback(contents) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const errors = [];

  for (const model of MODEL_CHAIN) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: { ...GENERATION_CONFIG, systemInstruction: SYSTEM_INSTRUCTION },
      });
      return { text: response.text, model };
    } catch (err) {
      errors.push({ model, error: err.message });
    }
  }

  throw new Error(
    `Semua model gagal:\n${errors.map(e => `• ${e.model}: ${e.error}`).join('\n')}`
  );
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const { conversation } = req.body;
  if (!Array.isArray(conversation) || conversation.length === 0) {
    return res.status(400).json({ message: 'conversation array diperlukan.' });
  }

  const contents = conversation.map(msg => ({
    role: msg.role === 'bot' ? 'model' : 'user',
    parts: [{ text: msg.text }],
  }));

  try {
    const { text, model } = await generateWithFallback(contents);
    return res.json({ result: text, model });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}
