import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;
const MODEL_CHAIN = ['gemini-2.0-flash-lite','gemini-2.0-flash-001','gemini-2.0-flash','gemini-flash-lite-latest','gemini-flash-latest'];
const SYSTEM_INSTRUCTION = `Kamu adalah HealthMate, asisten kesehatan AI untuk masyarakat Indonesia. Jawab dengan hangat, akurat, dan empati. SELALU ingatkan bukan pengganti dokter. Darurat: 119.`;
const GEN_CONFIG = { temperature: 0.2, topP: 0.85, topK: 30, maxOutputTokens: 1024 };

app.use(cors());
app.use(express.json());

async function generateWithFallback(contents) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  for (const model of MODEL_CHAIN) {
    try {
      const r = await ai.models.generateContent({ model, contents, config: { ...GEN_CONFIG, systemInstruction: SYSTEM_INSTRUCTION } });
      console.log(`✅ ${model}`);
      return { text: r.text, model };
    } catch (e) { console.warn(`❌ ${model}: ${e.message}`); }
  }
  throw new Error('Semua model gagal');
}

app.post('/api/chat', async (req, res) => {
  const { conversation } = req.body;
  if (!Array.isArray(conversation) || !conversation.length) return res.status(400).json({ message: 'conversation diperlukan' });
  const contents = conversation.map(m => ({ role: m.role === 'bot' ? 'model' : 'user', parts: [{ text: m.text }] }));
  try {
    const { text, model } = await generateWithFallback(contents);
    res.json({ result: text, model });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

app.get('/api/health', (_, res) => res.json({ status: 'ok', models: MODEL_CHAIN }));

app.listen(PORT, () => {
  console.log(`\n🏥 HealthMate Dev Server → http://localhost:${PORT}`);
  console.log(`🔑 API KEY: ${process.env.GEMINI_API_KEY ? '✅ OK' : '❌ TIDAK ADA - cek .env!'}\n`);
});
