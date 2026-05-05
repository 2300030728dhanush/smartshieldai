import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import SafeZones from './pages/SafeZones';
import DemandPrediction from './pages/DemandPrediction';
import SystemWorkflow from './pages/SystemWorkflow';
import Alerts from './pages/Alerts';
import Coverage from './pages/Coverage';
import Profile from './pages/Profile';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    const handler = (e) => {
      setToast(e.detail);
      setTimeout(() => setToast(null), 3000);
    };
    window.addEventListener('show-toast', handler);
    return () => window.removeEventListener('show-toast', handler);
  }, []);

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login onLogin={setUser} />} />
      </Routes>
    );
  }

  return (
    <div className="flex" style={{ minHeight: '100vh', position: 'relative' }}>
      <Sidebar />
      <div className="flex-col" style={{ flex: 1, display: 'flex' }}>
        <Header user={user} onLogout={() => setUser(null)} />
        <main style={{ padding: '2rem', flex: 1, overflowY: 'auto' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<SafeZones />} />
            <Route path="/demand" element={<DemandPrediction />} />
            <Route path="/workflow" element={<SystemWorkflow />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/insurance" element={<Coverage />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Global Toast */}
      {toast && (
        <div
          className="animate-fade-in"
          style={{
            position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999,
            padding: '1rem 1.5rem',
            background: toast.type === 'danger' ? 'var(--danger)' : 'var(--success)',
            color: 'white', borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            fontWeight: 500
          }}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
