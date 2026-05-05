import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const USERS = [
  { email: 'amit@zyryde.com', password: 'amit123', name: 'Amit Rawal', initials: 'AR' },
  { email: 'ansh@zyryde.com', password: 'ansh123', name: 'Ansh Barot', initials: 'AB' },
];

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = USERS.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('zyryde_user', JSON.stringify(user));
      navigate('/drivers');
    } else {
      setError('Invalid email or password!');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', Arial, sans-serif" }}>

      {/* Left Panel */}
      <div style={{ width: '420px', minWidth: '420px', background: '#0D1B3E', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px' }}>
        <div style={{ marginBottom: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '8px', padding: '6px 16px', fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>Company Admin System</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', margin: '32px 0 16px' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg, #4DA6FF 0%, #1a5aba 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', color: 'white', fontSize: '28px' }}>Z</div>
          <div>
            <div style={{ fontSize: '26px', fontWeight: '900', color: 'white', letterSpacing: '2px' }}>ZYRYDE</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>AUTOMOBILE PVT. LTD.</div>
          </div>
        </div>
        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '13px', lineHeight: '1.6', marginBottom: '32px' }}>
          Zyryde Automobile Pvt. Ltd.<br />Mumbai Fleet Management System
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%' }}>
          <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#F5A623' }}>3</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Active Cars</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#4DA6FF' }}>3</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Active Drivers</div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9' }}>
        <div style={{ width: '100%', maxWidth: '360px', padding: '24px' }}>
          <div style={{ fontSize: '24px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>Welcome back</div>
          <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '32px' }}>Sign in to Zyryde Admin Dashboard</div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => { setEmail(e.target.value); setError(''); }}
              placeholder="amit@zyryde.com"
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', background: 'white' }}
            />
          </div>

          <div style={{ marginBottom: '8px' }}>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '13px', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', background: 'white' }}
            />
          </div>

          {error && <div style={{ color: '#dc2626', fontSize: '12px', marginBottom: '12px', fontWeight: '600' }}>⚠️ {error}</div>}

          <button
            onClick={handleLogin}
            style={{ width: '100%', padding: '12px', background: '#1a5aba', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', marginTop: '8px', fontFamily: 'inherit' }}>
            Sign In →
          </button>

          <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '11px', color: '#94a3b8' }}>
            🔒 Secure access · Amit Rawal & Ansh Barot only
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;