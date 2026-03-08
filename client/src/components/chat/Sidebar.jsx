import { useTheme } from '../../context/ThemeContext.jsx';

const MODEL_CHAIN = [
  'gemini-2.0-flash-lite',
  'gemini-2.0-flash-001',
  'gemini-2.0-flash',
  'gemini-flash-lite-latest',
  'gemini-flash-latest',
];

const CrossIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
);
const BackIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);
const InfoIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const SunIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const MoonIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function Sidebar({
  onBack, onNewChat, sessions, activeSessionId,
  onLoadSession, activeModel, className = '',
}) {
  const { theme, toggle } = useTheme();

  return (
    <aside className={`sidebar ${className}`}>
      <div className="sb-head">
        <button className="back-btn" onClick={onBack} aria-label="Kembali ke beranda">
          <BackIcon /> Beranda
        </button>
        <div className="sb-logo">
          <div className="logo-mark sm"><CrossIcon /></div>
          HealthMate
        </div>
      </div>

      <div className="sb-actions">
        <button className="new-chat-btn" onClick={onNewChat} aria-label="Mulai percakapan baru">
          <PlusIcon /> Percakapan Baru
        </button>

        {/* Theme toggle in sidebar */}
        <button
          onClick={toggle}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '9px 13px', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', background: 'var(--surface)',
            color: 'var(--text2)', fontSize: '0.82rem', fontWeight: 500,
            cursor: 'pointer', transition: 'all var(--transition)',
            fontFamily: 'var(--f-body)',
          }}
          aria-label="Toggle dark/light mode"
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          Mode {theme === 'dark' ? 'Terang' : 'Gelap'}
        </button>
      </div>

      {/* Model Panel */}
      <div className="model-panel">
        <div className="mp-label">Model Aktif</div>
        <div className="mp-active">
          <div className="mp-dot" />
          <span className="mp-name">{activeModel || MODEL_CHAIN[0]}</span>
        </div>
        <div className="mp-chain">
          {MODEL_CHAIN.map(m => (
            <div
              key={m}
              className={`mp-chain-item ${m === activeModel ? 'cur' : ''}`}
            >
              <div className="mp-chain-dot" />
              {m}
            </div>
          ))}
        </div>
      </div>

      <div className="sb-section-label">Riwayat Chat</div>
      <div className="chat-history" role="list">
        {sessions.length === 0 ? (
          <p className="history-empty">Belum ada riwayat.</p>
        ) : (
          sessions.map(s => (
            <div
              key={s.id}
              className={`history-item ${s.id === activeSessionId ? 'active' : ''}`}
              onClick={() => onLoadSession(s.id)}
              role="listitem"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onLoadSession(s.id)}
            >
              {s.title}
            </div>
          ))
        )}
      </div>

      <div className="sb-footer">
        <div className="sb-note"><InfoIcon /> Bukan pengganti dokter</div>
      </div>
    </aside>
  );
}
