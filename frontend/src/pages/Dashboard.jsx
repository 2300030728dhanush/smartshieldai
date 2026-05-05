import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import AlertCard from '../components/AlertCard';
import { CloudRain, Navigation, ShieldCheck, Zap, Activity } from 'lucide-react';
import { showToast } from '../lib/toast';

const Dashboard = () => {
  const [earnings, setEarnings] = useState(1240.00);
  const [liveDrivers, setLiveDrivers] = useState(42);

  // Simulate real-time data flow to feel "fully working"
  useEffect(() => {
    const interval = setInterval(() => {
      setEarnings(prev => prev + (Math.random() * 2.5));
      setLiveDrivers(prev => Math.max(10, prev + Math.floor(Math.random() * 5) - 2));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-col gap-6">
      <div className="grid grid-cols-4 animate-fade-in">
        <StatCard 
          title="Current Risk Level" 
          value="Moderate" 
          change="+1 Level" 
          icon={<CloudRain size={24} color="var(--warning)" />} 
          trend="warning" 
        />
        <StatCard 
          title="Protected Earnings" 
          value={`$${earnings.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} 
          change="Live parametric trigger" 
          icon={<ShieldCheck size={24} color="var(--success)" />} 
          trend="success" 
        />
        <StatCard 
          title="Safe Zones Nearby" 
          value="4 Zones" 
          change="AI optimized routing" 
          icon={<Navigation size={24} color="var(--primary)" />} 
          trend="neutral" 
        />
        <StatCard 
          title="System Status" 
          value="AI Monitoring" 
          change="Synced exactly now" 
          icon={<Zap size={24} color="var(--secondary)" />} 
          trend="success" 
        />
      </div>

      <div className="grid grid-cols-3 animate-fade-in delay-1">
        <div className="flex-col gap-4" style={{ gridColumn: 'span 2' }}>
          <div className="glass-panel w-full" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
              <h3 className="text-xl flex items-center gap-2">
                Live Disruption Map
                <div style={{ padding: '0.25rem 0.5rem', background: 'var(--success-bg)', color: 'var(--success)', fontSize: '0.75rem', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Activity size={12} /> Live
                </div>
              </h3>
              <div className="badge warning">Weather Notice in Area</div>
            </div>
            
            <div className="map-container relative" style={{ flex: 1, minHeight: '400px', boxShadow: 'inset 0 0 50px rgba(15, 23, 42, 0.9)' }}>
              
              {/* Radar Animation */}
              <div className="radar-wrapper">
                 <div className="radar-sweep"></div>
              </div>

              <div className="map-overlay animate-float">
                 <div className="glass-panel" style={{ padding: '0.75rem 1rem', background: 'rgba(15, 23, 42, 0.85)', borderLeft: '3px solid var(--warning)' }}>
                    <div className="text-sm" style={{ fontWeight: 600 }}>Downtown Sector 4</div>
                    <div className="text-xs text-muted">Heavy Rainfall Expected</div>
                 </div>
              </div>
              
              {/* "ME" Location Indicator */}
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -100%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <div style={{ background: 'var(--primary)', color: 'white', padding: '0.2rem 0.65rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 800, border: '2px solid white', boxShadow: '0 8px 20px rgba(0,0,0,0.5)', zIndex: 2 }}>
                   ME
                 </div>
                 {/* Map Pin Triangle Base */}
                 <div style={{ width: '0', height: '0', borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '8px solid white', marginTop: '-1px', zIndex: 1 }}></div>
                 {/* Live Pulse shadow beneath the pin */}
                 <div className="alert-pulse" style={{ position: 'absolute', top: '100%', width: '40px', height: '40px', background: 'rgba(79, 70, 229, 0.4)', borderRadius: '50%', transform: 'translateY(-50%)', zIndex: 0 }}></div>
              </div>
              
              {/* Existing AI alerts & driver dots */}
              <div style={{ position: 'absolute', top: '35%', left: '60%', transform: 'translate(-50%, -50%)', width: '20px', height: '20px', background: 'var(--danger)', borderRadius: '50%', zIndex: 5, boxShadow: '0 0 10px var(--danger)' }} className="alert-pulse"></div>
              
              <div style={{ position: 'absolute', top: '70%', left: '35%', width: '15px', height: '15px', background: 'var(--success)', borderRadius: '50%', border: '2px solid white', zIndex: 5, transition: 'all 1s', boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)' }}></div>
              <div style={{ position: 'absolute', top: '25%', left: '80%', width: '15px', height: '15px', background: 'var(--success)', borderRadius: '50%', border: '2px solid white', zIndex: 5, boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)' }}></div>
              <div style={{ position: 'absolute', top: '55%', left: '60%', width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '50%', border: '2px solid white', zIndex: 5 }} className="animate-float"></div>
            </div>
            
            <div className="flex justify-between items-center" style={{ marginTop: '1.5rem' }}>
              <div className="text-sm text-muted">Tracking {liveDrivers} active drivers in your sector</div>
              <button 
                className="btn btn-primary"
                onClick={() => showToast('Optimum safe route synced to your navigation device!', 'success')}
              >
                Sync Safest Route
              </button>
            </div>
          </div>
        </div>

        <div className="flex-col gap-4 animate-fade-in delay-2">
          <h3 className="text-xl" style={{ marginBottom: '0.5rem' }}>Active Alerts</h3>
          <AlertCard 
            type="danger" 
            title="Severe Flood Warning" 
            desc="Sector 7 is experiencing severe waterlogging. AI predicts high disruption. Deliveries suspended." 
            time="Live" 
          />
          <AlertCard 
            type="warning" 
            title="AQI Spike Detected" 
            desc="Air Quality Index has exceeded 300 in North Block. Protective mask recommended." 
            time="45 mins ago" 
          />
          <AlertCard 
            type="success" 
            title="Coverage Activated" 
            desc={`Your parametric insurance policy has automatically triggered for $${(earnings - 1240).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} in missed hours.`} 
            time="Just now" 
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
