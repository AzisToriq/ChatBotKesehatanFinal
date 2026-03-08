const CrossIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"/>
  </svg>
);

function renderMarkdown(text) {
  // Escape HTML
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  html = html
    .replace(/```[\w]*\n?([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^## (.+)$/gm,  '<h3>$1</h3>')
    .replace(/^# (.+)$/gm,   '<h3>$1</h3>')
    .replace(/^[-•*] (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>)+/g, m => `<ul>${m}</ul>`)
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');

  return html;
}

export default function MessageBubble({ role, text, model }) {
  const isBot = role === 'bot';

  return (
    <div className={`msg-row ${role}`} role="article" aria-label={isBot ? 'Respons HealthMate' : 'Pesan Anda'}>
      <div className="msg-avatar" aria-hidden="true">
        {isBot ? <CrossIcon /> : 'Anda'}
      </div>
      <div className="msg-bubble">
        {isBot ? (
          <>
            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(text) }} />
            {model && (
              <div className="msg-model-tag">{model}</div>
            )}
          </>
        ) : (
          <span>{text}</span>
        )}
      </div>
    </div>
  );
}
