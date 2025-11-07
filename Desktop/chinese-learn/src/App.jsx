// App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Lessons from './pages/Lessons';
import Practice from './pages/Practice';
import Progress from './pages/Progress';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  // Initialize dark mode from localStorage
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'fa';
  });
  
  const [userProgress, setUserProgress] = useState({});
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  // Register Service Worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/chinese-learn/service-worker.js')
          .then((registration) => {
            console.log('SW registered:', registration);
          })
          .catch((error) => {
            console.log('SW registration failed:', error);
          });
      });
    }
  }, []);

  // Handle PWA Install Prompt
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Handle dark mode
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(dark));
  }, [dark]);

  // Handle language
  useEffect(() => {
    localStorage.setItem('language', lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');
  }, [lang]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    console.log(`User response to install prompt: ${outcome}`);
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 transition-colors duration-300">
      <Navbar dark={dark} setDark={setDark} lang={lang} setLang={setLang} />
      
      {/* PWA Install Banner */}
      {showInstallPrompt && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl p-4 shadow-2xl animate-bounce">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-bold text-lg">
                  {lang === 'fa' ? '📱 نصب اپلیکیشن' : '📱 Install App'}
                </p>
                <p className="text-sm opacity-90">
                  {lang === 'fa' 
                    ? 'برای دسترسی آسان‌تر نصب کنید'
                    : 'Install for easier access'
                  }
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleInstallClick}
                  className="px-4 py-2 bg-white text-red-600 rounded-xl font-bold hover:scale-105 transition-transform"
                >
                  {lang === 'fa' ? 'نصب' : 'Install'}
                </button>
                <button
                  onClick={() => setShowInstallPrompt(false)}
                  className="px-3 py-2 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/lessons" element={<Lessons lang={lang} userProgress={userProgress} setUserProgress={setUserProgress} />} />
          <Route path="/practice" element={<Practice lang={lang} />} />
          <Route path="/progress" element={<Progress lang={lang} userProgress={userProgress} />} />
          <Route path="/profile" element={<Profile lang={lang} />} />
          <Route path="*" element={<NotFound lang={lang} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;