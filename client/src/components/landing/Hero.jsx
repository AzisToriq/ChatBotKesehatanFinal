const ArrowRight = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const InfoIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const MsgIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function MedicalCross() {
  const PillIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="8" y="5" width="8" height="14" rx="4" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M8 12h8" stroke="currentColor" strokeWidth="1.8"/>
    </svg>
  );
  const EcgIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  const ShieldIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  const SmileIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );

  return (
    <div className="hero-right" aria-hidden="true">
      <div className="cross-container">
        <div className="ring ring-1" />
        <div className="ring ring-2" />
        <div className="ring ring-3" />

        <div className="cross-main">
          <div className="cross-glow" />
          <svg className="cross-svg" viewBox="0 0 120 120" fill="none">
            <rect x="45" y="10" width="30" height="100" rx="9" fill="currentColor" opacity="0.92"/>
            <rect x="10" y="45" width="100" height="30" rx="9" fill="currentColor" opacity="0.92"/>
          </svg>
        </div>

        <div className="orbit-item orbit-1"><PillIcon /></div>
        <div className="orbit-item orbit-2"><EcgIcon /></div>
        <div className="orbit-item orbit-3"><ShieldIcon /></div>
        <div className="orbit-item orbit-4"><SmileIcon /></div>
      </div>

      <div className="float-card float-card-1">
        <div className="fc-emoji">🩺</div>
        <div>
          <div className="fc-title">Analisis Gejala</div>
          <div className="fc-sub">Powered by Gemini</div>
        </div>
      </div>
      <div className="float-card float-card-2">
        <div className="fc-emoji">💊</div>
        <div>
          <div className="fc-title">Info Obat Aman</div>
          <div className="fc-sub">Berbasis bukti ilmiah</div>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ onStartChat }) {
  return (
    <section className="hero">
      {/* ECG line */}
      <div className="ecg-bg">
        <svg className="ecg-svg" viewBox="0 0 1400 120" preserveAspectRatio="none">
          <path className="ecg-path" d="M0,60 L100,60 L130,60 L145,15 L155,105 L165,60 L195,60 L220,60 L235,30 L245,90 L255,60 L400,60 L415,60 L430,10 L440,110 L450,60 L490,60 L560,60 L575,35 L585,85 L595,60 L700,60 L715,60 L730,15 L740,105 L750,60 L780,60 L820,60 L835,30 L845,90 L855,60 L1000,60 L1015,60 L1030,10 L1040,110 L1050,60 L1080,60 L1150,60 L1165,35 L1175,85 L1185,60 L1300,60 L1315,60 L1330,15 L1340,105 L1350,60 L1400,60"/>
        </svg>
      </div>
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-content">
        {/* Left */}
        <div>
          <div className="hero-tag">
            <div className="tag-pulse" />
            Didukung Google Gemini · 5 Model AI
          </div>

          <h1 className="hero-title">
            Informasi Kesehatan{' '}
            <span className="highlight">
              <svg className="title-cross" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <path d="M20 4v32M4 20h32" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
              Terpercaya
            </span>
            {' '}di Genggamanmu
          </h1>

          <p className="hero-desc">
            Tanyakan apa saja tentang gejala, pengobatan, gaya hidup sehat, dan nutrisi.
            HealthMate menggunakan multi-model AI untuk jawaban yang akurat dan empatik.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={onStartChat} aria-label="Mulai konsultasi kesehatan">
              <MsgIcon />
              Mulai Konsultasi Gratis
            </button>
            <a href="#how" className="btn-ghost">
              Cara Kerja
              <ArrowRight />
            </a>
          </div>

          <div className="hero-disclaimer">
            <InfoIcon />
            Bukan pengganti dokter. Untuk darurat hubungi <strong>&nbsp;119</strong>.
          </div>
        </div>

        {/* Right */}
        <MedicalCross />
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stats-inner">
          {[
            { num: '5', label: 'Model AI' },
            { num: '24/7', label: 'Tersedia' },
            { num: '100%', label: 'Gratis' },
            { num: '0', label: 'Data Disimpan' },
          ].map((s, i, arr) => (
            <div key={s.label} style={{ display: 'contents' }}>
              <div className="stat-item">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
              {i < arr.length - 1 && <div className="stat-divider" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
