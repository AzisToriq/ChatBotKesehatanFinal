// ── How It Works ─────────────────────────────────────
const MsgIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const LayersIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2L2 7l10 5 10-5-10-5M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M9 12l2 2 4-4M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const STEPS = [
  {
    num: '01', icon: <MsgIcon />, color: 'fi-teal',
    title: 'Ceritakan Keluhan',
    desc: 'Ketik gejala, pertanyaan, atau topik kesehatan yang ingin diketahui. Semakin detail, semakin relevan jawabannya.',
  },
  {
    num: '02', icon: <LayersIcon />, color: 'fi-green',
    title: 'AI Menganalisis',
    desc: 'HealthMate memproses pertanyaan melalui chain 5 model Gemini. Model paling efisien dicoba pertama, dengan fallback otomatis.',
  },
  {
    num: '03', icon: <CheckIcon />, color: 'fi-yellow',
    title: 'Dapatkan Informasi',
    desc: 'Terima penjelasan yang jelas, akurat, dan empatik. Lengkap dengan saran tindak lanjut dan kapan harus menemui dokter.',
  },
];

export function HowItWorks() {
  return (
    <section id="how">
      <div className="section-inner">
        <div className="section-tag">Cara Kerja</div>
        <h2 className="section-title">Tiga Langkah Sederhana</h2>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div key={s.num} style={{ display: 'contents' }}>
              <div className="step">
                <div className="step-num">{s.num}</div>
                <div className={`step-icon-wrap ${s.color}`}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="step-connector" aria-hidden="true">
                  <svg viewBox="0 0 60 20" fill="none" style={{ width: 60 }}>
                    <path d="M0 10 Q30 0 60 10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Disclaimer ───────────────────────────────────────
const AlertIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

export function DisclaimerSection() {
  return (
    <section className="disc-section" id="disclaimer">
      <div className="section-inner">
        <div className="disc-card">
          <div className="disc-icon"><AlertIcon /></div>
          <div>
            <h3>Pernyataan Penting</h3>
            <p>
              HealthMate adalah alat bantu informasi kesehatan berbasis AI dan{' '}
              <strong>bukan merupakan pengganti konsultasi medis profesional</strong>.
              Informasi yang diberikan bersifat edukatif dan umum. Selalu konsultasikan
              kondisi kesehatan Anda dengan dokter atau tenaga medis berlisensi,
              terutama untuk gejala yang serius atau kondisi kronis.
            </p>
            <p>
              Untuk keadaan darurat medis, segera hubungi{' '}
              <strong>119 (IGD)</strong> atau pergi ke unit gawat darurat terdekat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── CTA Section ──────────────────────────────────────
const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export function CTASection({ onStartChat }) {
  return (
    <section className="cta-section">
      <div className="section-inner">
        <div className="cta-card">
          <div className="cta-bg-cross" aria-hidden="true">
            <svg viewBox="0 0 200 200" fill="none">
              <path d="M100 20v160M20 100h160" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
            </svg>
          </div>
          <h2>Mulai Konsultasi Sekarang</h2>
          <p>Gratis. Tanpa registrasi. Tersedia 24/7.</p>
          <button
            className="btn-primary lg"
            onClick={onStartChat}
            aria-label="Mulai konsultasi sekarang"
          >
            Konsultasi Sekarang <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
