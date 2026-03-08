import { useState, useEffect, useRef, useCallback } from 'react';
import Sidebar        from '../components/chat/Sidebar.jsx';
import WelcomeScreen  from '../components/chat/WelcomeScreen.jsx';
import MessageBubble  from '../components/chat/MessageBubble.jsx';
import TypingIndicator from '../components/chat/TypingIndicator.jsx';
import InputArea      from '../components/chat/InputArea.jsx';
import { useTheme }   from '../context/ThemeContext.jsx';

const MODEL_CHAIN = [
  'gemini-2.0-flash-lite',
  'gemini-2.0-flash-001',
  'gemini-2.0-flash',
  'gemini-flash-lite-latest',
  'gemini-flash-latest',
];

const BackIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const CrossIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
);

function useSessions() {
  const [sessions, setSessions] = useState(
    () => JSON.parse(localStorage.getItem('hm_sessions') || '[]')
  );

  const save = useCallback((updated) => {
    const limited = updated.slice(0, 20);
    setSessions(limited);
    localStorage.setItem('hm_sessions', JSON.stringify(limited));
  }, []);

  const upsert = useCallback((id, title, conversation) => {
    setSessions(prev => {
      const existing = prev.find(s => s.id === id);
      let updated;
      if (existing) {
        updated = prev.map(s =>
          s.id === id ? { ...s, conversation, updatedAt: Date.now() } : s
        );
      } else {
        updated = [{ id, title, conversation, createdAt: Date.now(), updatedAt: Date.now() }, ...prev];
      }
      const limited = updated.slice(0, 20);
      localStorage.setItem('hm_sessions', JSON.stringify(limited));
      return limited;
    });
  }, []);

  return { sessions, upsert };
}

export default function ChatPage({ onBack }) {
  const [conversation,    setConversation]    = useState([]);
  const [messages,        setMessages]        = useState([]);   // {role, text, model?}
  const [inputVal,        setInputVal]        = useState('');
  const [isSending,       setIsSending]       = useState(false);
  const [isTyping,        setIsTyping]        = useState(false);
  const [activeModel,     setActiveModel]     = useState(MODEL_CHAIN[0]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [sidebarOpen,     setSidebarOpen]     = useState(false);

  const { sessions, upsert } = useSessions();
  const messagesEndRef = useRef(null);
  const { theme } = useTheme();

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() =>
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    );
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, isTyping, scrollToBottom]);

  // ── Send message ──────────────────────────────────
  const handleSend = useCallback(async () => {
    const text = inputVal.trim();
    if (!text || isSending) return;

    setIsSending(true);
    setInputVal('');

    const newConversation = [...conversation, { role: 'user', text }];
    setConversation(newConversation);
    setMessages(prev => [...prev, { role: 'user', text }]);
    setIsTyping(true);

    try {
      const res  = await fetch('/api/chat', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ conversation: newConversation }),
      });
      const data = await res.json();
      setIsTyping(false);

      if (!res.ok) throw new Error(data.message || 'Server error');

      const botText   = data.result || 'Maaf, tidak ada respons.';
      const usedModel = data.model  || MODEL_CHAIN[0];

      const updated = [...newConversation, { role: 'bot', text: botText }];
      setConversation(updated);
      setMessages(prev => [...prev, { role: 'bot', text: botText, model: usedModel }]);
      setActiveModel(usedModel);

      // Save session
      const sid   = activeSessionId || Date.now().toString();
      const title = text.length > 42 ? text.slice(0, 42) + '…' : text;
      if (!activeSessionId) setActiveSessionId(sid);
      upsert(sid, title, updated);

    } catch (err) {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'bot',
        text: `⚠️ **Gagal mendapat respons:** ${err.message || 'Coba beberapa saat lagi.'}`,
        model: null,
      }]);
    }

    setIsSending(false);
  }, [inputVal, isSending, conversation, activeSessionId, upsert]);

  // ── Chip click ────────────────────────────────────
  const handleChip = useCallback((chip) => {
    // Strip leading emoji/spaces
    const clean = chip.replace(/^[^\w\u00C0-\u024F\u0400-\u04FF]+/, '').trim();
    setInputVal(clean);
    setTimeout(() => {
      setInputVal(clean);
    }, 0);
  }, []);

  // ── Load session ──────────────────────────────────
  const handleLoadSession = useCallback((id) => {
    const s = sessions.find(x => x.id === id);
    if (!s) return;
    setActiveSessionId(id);
    setConversation(s.conversation);
    setMessages(s.conversation.map(m => ({ role: m.role, text: m.text })));
    setSidebarOpen(false);
  }, [sessions]);

  // ── New chat ──────────────────────────────────────
  const handleNewChat = useCallback(() => {
    setActiveSessionId(null);
    setConversation([]);
    setMessages([]);
    setInputVal('');
    setActiveModel(MODEL_CHAIN[0]);
    setSidebarOpen(false);
  }, []);

  const showWelcome = messages.length === 0;

  return (
    <div className="chat-page">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
            zIndex: 299, backdropFilter: 'blur(4px)',
          }}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        onBack={onBack}
        onNewChat={handleNewChat}
        sessions={sessions}
        activeSessionId={activeSessionId}
        onLoadSession={handleLoadSession}
        activeModel={activeModel}
        className={sidebarOpen ? 'open' : ''}
      />

      <main className="chat-main">
        {/* Header */}
        <header className="chat-header">
          <button
            className="mob-back"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka sidebar"
          >
            <BackIcon />
          </button>
          <div className="ch-info">
            <div className="logo-mark sm"><CrossIcon /></div>
            <div>
              <div className="ch-title">HealthMate AI</div>
              <div className="ch-model">{activeModel}</div>
            </div>
          </div>
          <div className="ch-status">
            <div className="ch-dot" aria-hidden="true" />
            <span>Online</span>
          </div>
        </header>

        {/* Messages */}
        <div
          className="messages-container"
          role="log"
          aria-live="polite"
          aria-label="Percakapan dengan HealthMate"
        >
          {showWelcome ? (
            <WelcomeScreen onChipClick={handleChip} />
          ) : (
            <div className="messages-list">
              {messages.map((msg, i) => (
                <MessageBubble
                  key={i}
                  role={msg.role}
                  text={msg.text}
                  model={msg.model}
                />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <InputArea
          value={inputVal}
          onChange={setInputVal}
          onSend={handleSend}
          disabled={isSending}
        />
      </main>
    </div>
  );
}
