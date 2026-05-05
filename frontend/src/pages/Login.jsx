import React, { useState } from 'react';
import { Shield, Lock, Mail, ArrowRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegistering ? 'register' : 'login';
      const payload = isRegistering ? { name, email, password } : { email, password };
      
      const response = await fetch(`http://localhost:5000/api/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        onLogin(data.user);
        navigate('/');
      } else {
        setError(data.message || (isRegistering ? 'Registration failed' : 'Invalid credentials'));
      }
    } catch (err) {
      if (!isRegistering && email === 'demo@smartshield.ai' && password === 'demo') {
         onLogin({ name: 'Demo User', role: 'Delivery Partner' });
         navigate('/');
      } else {
         setError('Cannot connect to server. Ensure your backend is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center p-4 w-full" style={{ minHeight: '100vh', background: 'radial-gradient(circle at center, var(--surface) 0%, var(--background) 100%)' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem' }}>
        <div className="flex-col items-center gap-4" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <div style={{ background: 'var(--primary)', padding: '1rem', borderRadius: '16px', display: 'inline-block' }}>
            <Shield color="white" size={32} />
          </div>
          <div>
            <h1 className="text-2xl" style={{ marginBottom: '0.25rem' }}>{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>
            <p className="text-sm text-muted">{isRegistering ? 'Join the SmartShield AI Platform' : 'Sign in to your SmartShield AI Dashboard'}</p>
          </div>
        </div>

        {error && (
          <div className="badge danger" style={{ width: '100%', marginBottom: '1.5rem', justifyContent: 'center', padding: '0.75rem', borderRadius: '8px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex-col gap-4">
          {isRegistering && (
            <div className="flex-col gap-2">
              <label className="text-sm" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="header-search" 
                  style={{ width: '100%', paddingLeft: '2.5rem' }} 
                  required={isRegistering} 
                />
              </div>
            </div>
          )}

          <div className="flex-col gap-2">
            <label className="text-sm" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@smartshield.ai"
                className="header-search" 
                style={{ width: '100%', paddingLeft: '2.5rem' }} 
                required 
              />
            </div>
          </div>

          <div className="flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-sm" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Password</label>
              {!isRegistering && (
                <a href="#" className="text-xs" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Forgot password?</a>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="header-search" 
                style={{ width: '100%', paddingLeft: '2.5rem' }} 
                required 
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full" 
            style={{ marginTop: '1rem', padding: '0.85rem' }}
            disabled={loading}
          >
            {loading ? (isRegistering ? 'Creating Account...' : 'Signing in...') : (isRegistering ? 'Create Account' : 'Sign In')} <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p className="text-sm text-muted">
            {isRegistering ? "Already have an account?" : "Don't have an account?"}{' '}
            <button 
              onClick={() => setIsRegistering(!isRegistering)} 
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', fontFamily: 'inherit' }}
            >
              {isRegistering ? 'Sign In' : 'Create an account'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
