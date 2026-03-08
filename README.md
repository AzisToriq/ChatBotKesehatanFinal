# 🏥 HealthMate AI

> Asisten Informasi Kesehatan berbasis AI untuk masyarakat Indonesia  
> **Gratis · 24/7 · Tanpa Registrasi · Multi-Model Gemini**

---

## 👤 Author

**Azis Toriq Maulana**

---

## 📁 Struktur Project

```
healthmate-react/
├── api/                        ← Vercel Serverless Functions
│   ├── chat.js                 ← POST /api/chat  (Gemini AI)
│   └── health.js               ← GET  /api/health (status)
│
├── client/                     ← React Frontend (Vite)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── styles/
│       │   ├── globals.css
│       │   └── mobile.css
│       ├── context/
│       │   └── ThemeContext.jsx
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Navbar.jsx
│       │   │   └── Footer.jsx
│       │   ├── landing/
│       │   │   ├── Hero.jsx
│       │   │   ├── Features.jsx
│       │   │   └── LandingSections.jsx
│       │   └── chat/
│       │       ├── Sidebar.jsx
│       │       ├── WelcomeScreen.jsx
│       │       ├── MessageBubble.jsx
│       │       ├── InputArea.jsx
│       │       └── TypingIndicator.jsx
│       └── pages/
│           ├── LandingPage.jsx
│           └── ChatPage.jsx
│
├── .env.example                ← Template environment variable
├── .gitignore
├── package.json                ← Root package (untuk api/)
├── vercel.json                 ← Konfigurasi Vercel
└── README.md
```

---

## 🚀 Cara Run Lokal

### Langkah 1 — Setup Environment Variable

```bash
# Salin template .env
cp .env.example .env
```

Buka file `.env` dan isi:
```
GEMINI_API_KEY=isi_api_key_kamu_disini
```

> Dapatkan API key gratis di: https://aistudio.google.com/apikey

---

### Langkah 2 — Install & Jalankan Frontend

```bash
cd client
npm install
npm run dev
```

Buka browser: **http://localhost:5173**

---

### Langkah 3 — Jalankan API Lokal (Pilih salah satu)

#### ✅ Cara Terbaik: Vercel CLI (mensimulasikan Vercel persis)

```bash
# Di folder ROOT project (bukan di client/)
npm install -g vercel
vercel dev
```

Vercel CLI akan:
- Menjalankan `api/chat.js` dan `api/health.js` sebagai serverless function
- Serve frontend dari `client/`
- Semuanya jalan di satu port

Buka browser: **http://localhost:3000**

---

#### Alternatif: Jalankan Terpisah (2 Terminal)

**Terminal 1 — Frontend:**
```bash
cd client
npm install
npm run dev
# → http://localhost:5173
```

**Terminal 2 — API (simulasi manual):**
```bash
# Buat file server-dev.js di root untuk testing lokal
# Atau gunakan vercel dev (lebih mudah)
```

> **Rekomendasi:** Gunakan `vercel dev` karena paling akurat dan mudah.

---

## ☁️ Deploy ke Vercel

### Cara 1 — Via GitHub (Paling Mudah)

1. Push project ke GitHub
2. Buka [vercel.com/new](https://vercel.com/new) → Import repo
3. Di **Environment Variables**, tambahkan:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** API key Gemini kamu
4. Klik **Deploy** ✅

### Cara 2 — Via Vercel CLI

```bash
vercel
# Ikuti wizard-nya
# Lalu set env variable:
vercel env add GEMINI_API_KEY
```

---

## 🔄 Model Chain Fallback

```
gemini-2.0-flash-lite     ← paling hemat, dicoba pertama
        ↓ (jika gagal)
gemini-2.0-flash-001
        ↓
gemini-2.0-flash
        ↓
gemini-flash-lite-latest
        ↓
gemini-flash-latest       ← fallback terakhir
```

Model yang sedang aktif ditampilkan di **sidebar** dan di bawah setiap **respons bot**.

---

## 🎨 Design System

| Feature | Detail |
|---------|--------|
| Dark Mode | Teal pada hitam pekat |
| Light Mode | Teal pada hijau muda bersih |
| Fonts | Bricolage Grotesque + Figtree |
| Theme Persistence | `localStorage` hm_theme |
| Responsive | Mobile-first, breakpoints 768px + 1024px |

---

## ⚠️ Disclaimer

HealthMate adalah alat bantu edukasi kesehatan berbasis AI.  
**Bukan pengganti dokter.** Untuk darurat medis hubungi **119**.
