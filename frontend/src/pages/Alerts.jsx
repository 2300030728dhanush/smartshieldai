import React, { useState, useEffect } from 'react';
import AlertCard from '../components/AlertCard';
import { Bell } from 'lucide-react';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/alerts')
      .then(res => res.json())
      .then(data => setAlerts(data))
      .catch(err => {
        setAlerts([
          { id: 101, type: "danger", title: "Severe Flood Warning", desc: "Sector 7 is experiencing severe waterlogging." },
          { id: 102, type: "warning", title: "AQI Spike", desc: "PM2.5 above 300. Masks required." }
        ]);
      });
  }, []);

  return (
    <div className="flex-col gap-6">
      <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <div style={{ background: 'var(--warning)', padding: '0.5rem', borderRadius: '8px' }}>
          <Bell size={24} color="white" />
        </div>
        <h2 className="text-2xl">System Alerts</h2>
      </div>
      <div className="flex-col gap-4" style={{ maxWidth: '800px' }}>
        {alerts.map(a => (
          <AlertCard key={a.id} type={a.type} title={a.title} desc={a.desc} time="Recent" />
        ))}
      </div>
    </div>
  );
};

export default Alerts;
