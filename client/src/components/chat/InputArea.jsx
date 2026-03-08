import { useEffect, useRef } from 'react';

const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function InputArea({ value, onChange, onSend, disabled }) {
  const textareaRef = useRef(null);

  // Auto resize
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 140) + 'px';
  }, [value]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) onSend();
    }
  };

  return (
    <div className="input-area">
      <div className="input-wrap">
        <textarea
          ref={textareaRef}
          className="chat-input"
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tanyakan seputar kesehatan Anda..."
          rows={1}
          autoComplete="off"
          aria-label="Ketik pesan kesehatan"
        />
        <button
          className="send-btn"
          onClick={onSend}
          disabled={disabled || !value.trim()}
          aria-label="Kirim pesan"
          title="Kirim (Enter)"
        >
          <SendIcon />
        </button>
      </div>
      <p className="input-note">
        ⚕️ HealthMate bukan pengganti dokter. Darurat: <strong>119</strong>
      </p>
    </div>
  );
}
