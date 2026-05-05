import React from 'react';
import { User, Mail, Briefcase } from 'lucide-react';
import { showToast } from '../lib/toast';

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user')) || { name: "Demo User", role: "Delivery Partner", email: "demo@smartshield.ai" };
  
  return (
    <div className="flex-col gap-6">
      <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
          <User size={24} color="white" />
        </div>
        <h2 className="text-2xl">User Profile</h2>
      </div>
      
      <div className="glass-panel flex-col gap-6" style={{ maxWidth: '500px' }}>
         <div className="flex items-center gap-4">
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <User size={32} color="var(--text-muted)" />
            </div>
            <div>
               <div className="text-xl">{user.name}</div>
               <div className="badge primary" style={{ marginTop: '0.5rem', background: 'var(--primary)', color: 'white' }}>{user.role}</div>
            </div>
         </div>
         
         <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />
         
         <div className="flex-col gap-4">
            <div>
               <label className="text-muted text-sm flex items-center gap-2"><User size={14} /> Full Name</label>
               <div className="text-lg" style={{ marginTop: '0.25rem' }}>{user.name}</div>
            </div>
            <div>
               <label className="text-muted text-sm flex items-center gap-2"><Mail size={14} /> Email Address</label>
               <div className="text-lg" style={{ marginTop: '0.25rem' }}>{user.email || 'N/A'}</div>
            </div>
            <div>
               <label className="text-muted text-sm flex items-center gap-2"><Briefcase size={14} /> Account Type</label>
               <div className="text-lg" style={{ marginTop: '0.25rem' }}>{user.role}</div>
            </div>
         </div>
         
         <button onClick={() => showToast("Account editing is temporarily locked for backend security.", "danger")} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Edit Details</button>
      </div>
    </div>
  );
};

export default Profile;
