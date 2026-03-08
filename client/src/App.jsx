import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext.jsx';
import LandingPage from './pages/LandingPage.jsx';
import ChatPage   from './pages/ChatPage.jsx';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'chat'

  return (
    <ThemeProvider>
      {view === 'landing' ? (
        <LandingPage onStartChat={() => setView('chat')} />
      ) : (
        <ChatPage onBack={() => setView('landing')} />
      )}
    </ThemeProvider>
  );
}
