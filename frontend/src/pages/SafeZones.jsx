import React, { useState, useEffect } from 'react';
import { Map as MapIcon, Navigation } from 'lucide-react';
import { showToast } from '../lib/toast';

const SafeZones = () => {
  const [zones, setZones] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/predict/safe-zones')
      .then(res => res.json())
      .then(data => setZones(data))
      .catch(err => {
         console.error('Failed to fetch from AI backend. Using fallback.');
         setZones([
           { zone_name: "North Ave", risk: "Low", demand: "High" },
           { zone_name: "West End", risk: "Low", demand: "Medium" }
         ]);
      });
  }, []);

  return (
    <div className="flex-col gap-6">
      <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
          <MapIcon size={24} color="white" />
        </div>
        <h2 className="text-2xl">AI Recommended Safe Zones</h2>
      </div>
      <div className="grid grid-cols-2">
        {zones.map((zone, i) => (
          <div key={i} className="glass-panel flex justify-between items-center">
            <div>
              <h3 className="text-xl" style={{ marginBottom: '0.5rem' }}>{zone.zone_name}</h3>
              <div className="flex items-center gap-2">
                <span className="badge success">Risk: {zone.risk}</span>
                <span className="badge" style={{ background: 'var(--primary)', color: 'white' }}>Demand: {zone.demand}</span>
              </div>
            </div>
            <button onClick={() => showToast(`Navigation started to ${zone.zone_name}!`, 'success')} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Navigation size={18} /> Navigate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SafeZones;
