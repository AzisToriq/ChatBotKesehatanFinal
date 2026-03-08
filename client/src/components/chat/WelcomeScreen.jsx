const CHIPS = [
  '🤒 Apa gejala flu berat?',
  '💊 Cara aman konsumsi obat',
  '🥦 Pola makan sehat harian',
  '😴 Tips tidur berkualitas',
  '🏃 Olahraga ringan untuk pemula',
  '🩺 Kapan harus ke dokter?',
  '❤️ Cara menjaga jantung sehat',
  '🧘 Tips kelola stres',
];

export default function WelcomeScreen({ onChipClick }) {
  return (
    <div className="chat-welcome">
      <div className="cw-icon" aria-hidden="true">
        <svg width="42" height="42" viewBox="0 0 120 120" fill="none">
          <rect x="45" y="10" width="30" height="100" rx="10" fill="currentColor" opacity="0.88"/>
          <rect x="10" y="45" width="100" height="30" rx="10" fill="currentColor" opacity="0.88"/>
        </svg>
      </div>
      <h2>Halo! Saya HealthMate 👋</h2>
      <p>
        Asisten informasi kesehatan AI siap membantu Anda. Tanyakan apa saja seputar
        gejala, obat, nutrisi, atau gaya hidup sehat.
      </p>
      <div className="cw-alert" role="alert">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
        Darurat medis? Hubungi <strong>&nbsp;119&nbsp;</strong> atau pergi ke IGD terdekat.
      </div>
      <div className="quick-chips" role="list">
        {CHIPS.map(chip => (
          <button
            key={chip}
            className="chip"
            role="listitem"
            onClick={() => onChipClick(chip)}
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
