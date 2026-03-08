const CrossIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"/>
  </svg>
);

export default function TypingIndicator() {
  return (
    <div className="typing-row" role="status" aria-label="HealthMate sedang mengetik">
      <div className="msg-avatar" aria-hidden="true">
        <CrossIcon />
      </div>
      <div className="typing-bubble">
        <div className="t-dot" />
        <div className="t-dot" />
        <div className="t-dot" />
      </div>
    </div>
  );
}
