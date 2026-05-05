import React from 'react';
import { X, Shield } from 'lucide-react';

const AboutModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '600px', position: 'relative', background: 'var(--surface)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
          <X size={24} />
        </button>
        
        <div className="flex items-center gap-3" style={{ marginBottom: '1.5rem' }}>
           <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: '12px' }}>
             <Shield color="white" size={28} />
           </div>
           <h2 className="text-2xl">About SmartShield AI</h2>
        </div>
        
        <div className="flex-col gap-4 text-muted" style={{ lineHeight: 1.6 }}>
          <p>
            <strong>SmartShield AI</strong> is a revolutionary platform designed specifically to protect gig workers (delivery partners, rideshare drivers, etc.).
          </p>
          <p>
            When severe weather (like floods) or hazardous conditions (like high AQI) prevent you from working safely, our AI detects the disruption in real-time. 
            Instead of losing your daily earnings, our automated <strong>Parametric Insurance</strong> kicks in, mapping out the exact lost hours and issuing instantaneous payouts directly to your account.
          </p>
          <div className="flex-col gap-2" style={{ background: 'var(--surface-light)', padding: '1.25rem', borderRadius: '12px', marginTop: '0.5rem', color: 'var(--text-main)' }}>
            <div className="flex items-center gap-2"><span style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>•</span> <strong>Live AI Map:</strong> Tracks local weather and calculates risk severity dynamically.</div>
            <div className="flex items-center gap-2"><span style={{ color: 'var(--success)', fontSize: '1.5rem' }}>•</span> <strong>Parametric Coverage:</strong> Automatically protects your predicted daily income during red alerts.</div>
            <div className="flex items-center gap-2"><span style={{ color: 'var(--warning)', fontSize: '1.5rem' }}>•</span> <strong>Safe Zones:</strong> Navigates you to high-demand areas where conditions are safe.</div>
          </div>
        </div>

        <button className="btn btn-primary w-full" onClick={onClose} style={{ marginTop: '2rem' }}>Got it, thanks!</button>
      </div>
    </div>
  );
};

export default AboutModal;
