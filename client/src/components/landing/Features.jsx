const FEATURES = [
  {
    icon: 'layers',
    color: 'fi-teal',
    accent: true,
    title: 'Multi-Model AI Chain',
    desc: '5 model Gemini dicoba secara berurutan. Jika satu model tidak tersedia, sistem beralih otomatis — tanpa gangguan.',
    extra: true,
  },
  {
    icon: 'ecg',
    color: 'fi-green',
    title: 'Respons Berbasis Bukti',
    desc: 'Temperature rendah memastikan jawaban konsisten, akurat, dan sesuai pedoman medis umum.',
  },
  {
    icon: 'shield',
    color: 'fi-yellow',
    title: 'Privasi Terjaga',
    desc: 'Percakapan tidak disimpan di server. Riwayat hanya ada di browser Anda. Data kesehatan Anda tetap milik Anda.',
  },
  {
    icon: 'heart',
    color: 'fi-red',
    title: 'Empati & Bahasa Lokal',
    desc: 'Berkomunikasi dalam Bahasa Indonesia yang hangat, tanpa jargon medis yang membingungkan.',
  },
  {
    icon: 'clock',
    color: 'fi-purple',
    title: 'Respons Cepat 24/7',
    desc: 'Tersedia kapan saja. Tidak perlu menunggu jam praktek untuk mendapat informasi kesehatan dasar.',
  },
  {
    icon: 'users',
    color: 'fi-blue',
    title: 'Konteks Multi-Turn',
    desc: 'Mengingat seluruh percakapan dalam sesi aktif sehingga saran lebih personal dan relevan.',
  },
];

const MODEL_CHAIN = [
  'Flash Lite', 'Flash 001', 'Flash', '···'
];

function Icon({ type }) {
  const props = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true };
  switch (type) {
    case 'layers':
      return <svg {...props}><path d="M12 2L2 7l10 5 10-5-10-5M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    case 'ecg':
      return <svg {...props}><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    case 'shield':
      return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    case 'heart':
      return <svg {...props}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    case 'clock':
      return <svg {...props}><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
    case 'users':
      return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    default:
      return null;
  }
}

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="section-inner">
        <div className="section-tag">Mengapa HealthMate?</div>
        <h2 className="section-title">Teknologi Terdepan untuk<br />Kesehatan Anda</h2>

        <div className="features-grid">
          {FEATURES.map(f => (
            <div key={f.title} className={`feature-card ${f.accent ? 'accent' : ''}`}>
              <div className={`feature-icon ${f.color}`}>
                <Icon type={f.icon} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              {f.extra && (
                <div className="model-chain-row">
                  {MODEL_CHAIN.map((m, i) => (
                    <span key={m} style={{ display: 'contents' }}>
                      <span className={`mc-tag ${i === 0 ? 'active' : ''}`}>{m}</span>
                      {i < MODEL_CHAIN.length - 1 && <span className="mc-arrow">→</span>}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
