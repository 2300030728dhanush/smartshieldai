import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, Home, Map, Bell, CreditCard, User, Info, TrendingUp, Share2 } from 'lucide-react';
import AboutModal from './AboutModal';

const Sidebar = () => {
  const [isAboutOpen, setAboutOpen] = useState(false);

  return (
    <aside style={{ width: '260px', background: 'var(--surface)', borderRight: '1px solid var(--border)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
      <div className="flex items-center gap-2" style={{ marginBottom: '3rem' }}>
        <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
          <Shield color="white" size={24} />
        </div>
        <h1 className="text-xl">SmartShield <span style={{ color: 'var(--primary)' }}>AI</span></h1>
      </div>

      <nav className="flex-col gap-2" style={{ flex: 1 }}>
        <NavLink to="/" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
          <Home size={20} /> Dashboard
        </NavLink>
        <NavLink to="/map" className="sidebar-item">
          <Map size={20} /> Safe Zones
        </NavLink>
        <NavLink to="/demand" className="sidebar-item">
          <TrendingUp size={20} /> AI Demand
        </NavLink>
        <NavLink to="/workflow" className="sidebar-item">
          <Share2 size={20} /> Demo Pipeline
        </NavLink>
        <NavLink to="/alerts" className="sidebar-item">
          <Bell size={20} /> Alerts
        </NavLink>
        <NavLink to="/insurance" className="sidebar-item">
          <CreditCard size={20} /> My Coverage
        </NavLink>
        <NavLink to="/profile" className="sidebar-item">
          <User size={20} /> Profile
        </NavLink>

        <div style={{ margin: '1rem 0', height: '1px', background: 'var(--border)' }} />

        <button onClick={() => setAboutOpen(true)} className="sidebar-item" style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left', fontFamily: 'inherit', fontSize: '1rem', color: 'var(--success)' }}>
          <Info size={20} /> About Platform
        </button>
      </nav>

      <div className="glass-panel" style={{ marginTop: 'auto', padding: '1rem', background: 'var(--success-bg)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
        <h4 className="text-sm" style={{ color: 'var(--success)', fontWeight: 600 }}>Active Coverage</h4>
        <p className="text-xs text-muted" style={{ marginTop: '0.5rem' }}>Your shifts are currently protected.</p>
      </div>

      <AboutModal isOpen={isAboutOpen} onClose={() => setAboutOpen(false)} />
    </aside>
  );
};

export default Sidebar;
