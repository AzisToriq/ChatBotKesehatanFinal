import { useTheme } from '../../context/ThemeContext.jsx';

const CrossIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
  </svg>
);
const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function Navbar({ onStartChat }) {
  const { theme, toggle } = useTheme();

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-logo">
          <div className="logo-mark"><CrossIcon /></div>
          HealthMate
          <span className="logo-badge">AI</span>
        </div>

        <div className="nav-links">
          <a href="#features">Fitur</a>
          <a href="#how">Cara Kerja</a>
          <a href="#disclaimer">Tentang</a>
        </div>

        <div className="nav-right">
          <button
            className="theme-toggle"
            onClick={toggle}
            aria-label={`Ganti ke mode ${theme === 'dark' ? 'terang' : 'gelap'}`}
            title={`Mode ${theme === 'dark' ? 'terang' : 'gelap'}`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button className="nav-cta" onClick={onStartChat} aria-label="Mulai konsultasi">
            <span className="nav-cta-text">Konsultasi</span>
            <ArrowRight />
          </button>
        </div>
      </div>
    </nav>
  );
}
