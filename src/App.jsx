import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import PasswordGenerator from './components/PasswordGenerator';
import PasswordHistory from './components/PasswordHistory';
import SecurityTips from './components/SecurityTips';
import Footer from './components/Footer';
import Toast from './components/Toast';
import './styles/app.css';

function App() {
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  const addToHistory = useCallback((entry) => {
    if (Array.isArray(entry)) {
      const unique = [...new Set(entry.filter(Boolean))];
      setHistory(unique.slice(0, 3));
      return;
    }

    if (!entry) return;

    setHistory((prev) => [entry, ...prev.filter((p) => p !== entry)].slice(0, 3));
  }, []);

  return (
    <div className="app">
      <div className="app__background" aria-hidden="true">
        <div className="app__orb app__orb--1" />
        <div className="app__orb app__orb--2" />
        <div className="app__orb app__orb--3" />
      </div>

      <Navbar />

      <main className="app__main" id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero__title">
            Secure Password Generator
          </h1>
          <p className="hero__description">
            Generate strong, secure, and customizable passwords instantly.
          </p>
        </section>

        <PasswordGenerator
          onPasswordGenerated={addToHistory}
          onCopy={showToast}
        />

        <PasswordHistory
          history={history}
          onCopy={showToast}
        />

        <SecurityTips />
      </main>

      <Footer />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </div>
  );
}

export default App;
