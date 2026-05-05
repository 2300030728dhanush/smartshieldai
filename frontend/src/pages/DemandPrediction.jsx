import React, { useState } from 'react';
import { TrendingUp, Activity } from 'lucide-react';
import { showToast } from '../lib/toast';

const DemandPrediction = () => {
  const [predictions] = useState([
    { time: '12:00 PM', demand: 85, zone: 'North Ave' },
    { time: '1:00 PM', demand: 92, zone: 'North Ave' },
    { time: '2:00 PM', demand: 45, zone: 'West End' },
    { time: '3:00 PM', demand: 60, zone: 'Downtown' },
    { time: '4:00 PM', demand: 100, zone: 'Financial Dist' },
    { time: '5:00 PM', demand: 75, zone: 'Sector 4' }
  ]);

  return (
    <div className="flex-col gap-6 animate-fade-in">
      <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
          <TrendingUp size={24} color="white" />
        </div>
        <h2 className="text-2xl">AI Demand Prediction</h2>
      </div>

      <div className="glass-panel text-muted" style={{ maxWidth: '800px', lineHeight: 1.6 }}>
        Our predictive AI engine analyzes real-time weather anomalies and local traffic behaviors to forecast high-income and low-risk target zones over the next 6 hours. Head to the highest demand zones to maximize earnings safely.
      </div>

      <div className="glass-panel" style={{ width: '100%', maxWidth: '800px', padding: '2rem' }}>
        <div className="flex justify-between items-end" style={{ height: '250px', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          {predictions.map((p, i) => (
            <div key={i} className="flex-col items-center justify-end" style={{ flex: 1, gap: '0.5rem', height: '100%' }}>
              <span className="text-xs font-bold" style={{ color: p.demand > 80 ? 'var(--success)' : p.demand > 50 ? 'var(--warning)' : 'var(--danger)' }}>
                {p.demand}%
              </span>
              <div 
                className="animate-fade-in"
                style={{ 
                  width: '100%', 
                  height: `${p.demand}%`, 
                  background: p.demand > 80 ? 'var(--success-bg)' : p.demand > 50 ? 'var(--warning-bg)' : 'var(--danger-bg)',
                  border: `1px solid ${p.demand > 80 ? 'var(--success)' : p.demand > 50 ? 'var(--warning)' : 'var(--danger)'}`,
                  borderRadius: '4px 4px 0 0',
                  transition: 'height 1s ease-out'
                }} 
              />
              <span className="text-xs text-muted" style={{ whiteSpace: 'nowrap' }}>{p.time}</span>
              <span className="text-xs text-main" style={{ whiteSpace: 'nowrap', opacity: 0.8 }}>{p.zone}</span>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center" style={{ marginTop: '2rem' }}>
          <div className="flex gap-4">
             <div className="flex items-center gap-2"><div style={{ width: '12px', height: '12px', background: 'var(--success)' }}></div> <span className="text-sm">High Demand</span></div>
             <div className="flex items-center gap-2"><div style={{ width: '12px', height: '12px', background: 'var(--warning)' }}></div> <span className="text-sm">Moderate</span></div>
             <div className="flex items-center gap-2"><div style={{ width: '12px', height: '12px', background: 'var(--danger)' }}></div> <span className="text-sm">Low Demand (Risk)</span></div>
          </div>
          <button onClick={() => showToast('Predictive model synced to your router!', 'success')} className="btn btn-primary">
             <Activity size={18} /> Sync Forecast
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemandPrediction;
