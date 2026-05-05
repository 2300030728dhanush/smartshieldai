import React from 'react';
import { Search, Bell, User as UserIcon, LogOut } from 'lucide-react';

import { showToast } from '../lib/toast';

const Header = ({ user, onLogout }) => {
  return (
    <header className="flex items-center justify-between" style={{ background: 'var(--background)', padding: '1.25rem 2rem', borderBottom: '1px solid var(--border)' }}>
      <div>
        <h2 className="text-lg">Dashboard Overview</h2>
        <p className="text-sm text-muted">Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋</p>
      </div>

      <div className="flex items-center gap-6">
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input type="text" className="header-search" placeholder="Search safe zones or alerts..." style={{ paddingLeft: '2.5rem' }} />
        </div>

        <button onClick={() => showToast('You have 3 unread weather impact alerts!', 'success')} className="flex items-center justify-center p-2" style={{ background: 'var(--surface)', borderRadius: '50%', border: '1px solid var(--border)', cursor: 'pointer', position: 'relative' }}>
          <Bell size={20} color="var(--text-main)" />
          <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '10px', height: '10px', background: 'var(--danger)', borderRadius: '50%' }} />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 cursor-pointer" style={{ cursor: 'pointer' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserIcon size={20} color="white" />
            </div>
            <div>
              <div className="text-sm" style={{ fontWeight: 600 }}>{user?.name || 'John Doe'}</div>
              <div className="text-xs text-muted">{user?.role || 'Delivery Partner'}</div>
            </div>
          </div>
          <button onClick={onLogout} className="flex items-center justify-center p-2" style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginLeft: '1rem' }} title="Log out">
            <LogOut size={20} color="var(--danger)" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
