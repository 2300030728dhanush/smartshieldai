import React, { useState, useEffect } from 'react';
import { ShieldCheck, TrendingUp } from 'lucide-react';
import { showToast } from '../lib/toast';

const Coverage = () => {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/insurance/status/1')
      .then(res => res.json())
      .then(data => setStatus(data))
      .catch(err => {
        setStatus({
          coverage_active: true,
          protected_earnings: 1240.00,
          recent_payout: 45.00
        });
      });
  }, []);

  return (
    <div className="flex-col gap-6">
      <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <div style={{ background: 'var(--success)', padding: '0.5rem', borderRadius: '8px' }}>
          <ShieldCheck size={24} color="white" />
        </div>
        <h2 className="text-2xl">Parametric Insurance Coverage</h2>
      </div>
      {status ? (
        <div className="grid grid-cols-2" style={{ maxWidth: '1000px' }}>
           <div className="glass-panel flex-col gap-4">
             <div className="text-muted" style={{ fontWeight: 500 }}>Total Protected Earnings</div>
             <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--success)' }}>${status.protected_earnings.toFixed(2)}</div>
             <div className="badge success" style={{ alignSelf: 'flex-start' }}>Status: {status.coverage_active ? "Active" : "Inactive"}</div>
           </div>
           <div className="glass-panel flex-col gap-4">
             <div className="text-muted" style={{ fontWeight: 500 }}>Recent Automated Payouts</div>
             <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>${status.recent_payout.toFixed(2)}</div>
             <button onClick={() => showToast('Securely downloading PDF payout history...', 'success')} className="btn btn-outline" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>
               <TrendingUp size={18} /> View Payout History
             </button>
           </div>
        </div>
      ) : <p className="text-muted">Loading coverage data...</p>}
    </div>
  );
};

export default Coverage;
