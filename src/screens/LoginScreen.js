import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RESTAURANT } from '../data/data';

const ROLES = [
  { key: 'customer', label: 'Customer', emoji: '👤' },
  { key: 'rider', label: 'Rider', emoji: '🏍️' },
  { key: 'admin', label: 'Admin', emoji: '👑' },
  { key: 'superadmin', label: 'Super Admin', emoji: '🖥️' },
];

export default function LoginScreen() {
  const { login } = useApp();
  const [role, setRole] = useState('customer');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (!phone || !password) { setError('Please fill in all fields'); return; }
    const ok = login(phone, password, role);
    if (!ok) setError('Invalid phone or password');
    else setError('');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 220, position: 'relative', overflow: 'hidden' }}>
        <img src={RESTAURANT.photos[0]} alt="Royal Inn" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(13,17,23,1))' }} />
        <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
          <h1 style={{ fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#fff' }}>🏮 Royal Inn</h1>
          <p style={{ color: 'var(--gold)', fontSize: 14 }}>{RESTAURANT.tagline}</p>
        </div>
      </div>

      <div style={{ flex: 1, padding: '24px 20px' }}>
        <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 20 }}>Welcome Back!</h2>

        <div style={{ marginBottom: 20 }}>
          <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 10 }}>Login as:</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {ROLES.map(r => (
              <button key={r.key} onClick={() => { setRole(r.key); setError(''); }}
                style={{
                  background: role === r.key ? 'var(--gold)' : 'var(--bg3)',
                  color: role === r.key ? '#000' : 'var(--text)',
                  border: role === r.key ? 'none' : '1px solid var(--border)',
                  borderRadius: 10, padding: '10px 8px', fontWeight: 600, fontSize: 13,
                  display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center'
                }}>
                {r.emoji} {r.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
          <input className="input-field" type="tel" placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} />
          <div style={{ position: 'relative' }}>
            <input className="input-field" type={showPass ? 'text' : 'password'} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()} style={{ paddingRight: 44 }} />
            <button onClick={() => setShowPass(!showPass)}
              style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', color: 'var(--text2)', fontSize: 18 }}>
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        {error && <p style={{ color: 'var(--red)', fontSize: 13, marginBottom: 12, textAlign: 'center' }}>⚠️ {error}</p>}

        <button className="btn-gold" onClick={handleLogin}>Login →</button>

        <div style={{ marginTop: 24, padding: 14, background: 'var(--bg3)', borderRadius: 10, border: '1px solid var(--border)' }}>
          <p style={{ color: 'var(--text2)', fontSize: 12, marginBottom: 8, fontWeight: 600 }}>Demo Credentials:</p>
          <p style={{ fontSize: 11, color: 'var(--text2)', lineHeight: 1.8 }}>
            👤 Customer: 9847003162 / 123456<br/>
            🏍️ Rider: 9800001111 / rider123<br/>
            👑 Admin: 9847003162 / royalinn2024<br/>
            🖥️ Super Admin: 9800000000 / super2024
          </p>
        </div>
      </div>
    </div>
  );
}
