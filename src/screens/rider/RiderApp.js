import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function RiderApp() {
  const { currentUser, orders, updateOrderStatus, logout } = useApp();
  const [tab, setTab] = useState('available');

  const available = orders.filter(o => o.status === 'Confirmed' && !o.rider);
  const myDeliveries = orders.filter(o => o.rider === currentUser.name);
  const active = myDeliveries.filter(o => o.status === 'Out for Delivery');
  const completed = myDeliveries.filter(o => o.status === 'Delivered');
  const todayEarnings = completed.length * 50;

  const acceptOrder = (id) => updateOrderStatus(id, 'Out for Delivery');
  const markDelivered = (id) => updateOrderStatus(id, 'Delivered');

  return (
    <div>
      <div className="header">
        <div>
          <h2>🏍️ Rider Panel</h2>
          <p style={{ fontSize: 12, color: 'var(--text2)' }}>{currentUser.name}</p>
        </div>
        <button onClick={logout} style={{ background: 'none', color: 'var(--text2)', fontSize: 13 }}>Logout</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, padding: '12px 16px' }}>
        {[
          { label: 'Deliveries', value: currentUser.deliveries + completed.length },
          { label: "Today's ₨", value: todayEarnings },
          { label: 'Rating', value: `⭐ ${currentUser.rating}` },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center', padding: '10px 8px' }}>
            <p style={{ fontSize: 18, fontWeight: 700, color: 'var(--gold)' }}>{s.value}</p>
            <p style={{ fontSize: 10, color: 'var(--text2)', marginTop: 2 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', margin: '0 16px' }}>
        {['available', 'active', 'completed'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex: 1, background: 'none', color: tab === t ? 'var(--gold)' : 'var(--text2)', borderBottom: tab === t ? '2px solid var(--gold)' : '2px solid transparent', padding: '10px 0', fontSize: 12, fontWeight: 600, textTransform: 'capitalize' }}>
            {t} {t === 'available' ? `(${available.length})` : t === 'active' ? `(${active.length})` : `(${completed.length})`}
          </button>
        ))}
      </div>

      <div style={{ padding: '12px 16px 80px' }}>
        {tab === 'available' && (available.length === 0
          ? <div className="empty-state"><div className="emoji">⏳</div><h3>No orders yet</h3><p>New orders will appear here</p></div>
          : available.map(o => (
            <div key={o.id} className="card" style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>#{o.id}</span>
                <span style={{ color: 'var(--gold)', fontWeight: 700 }}>₨{o.total}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>👤 {o.customer}</p>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 8 }}>📍 {o.address}</p>
              <button className="btn-gold" onClick={() => acceptOrder(o.id)} style={{ padding: '10px', fontSize: 13 }}>Accept Delivery →</button>
            </div>
          )))}

        {tab === 'active' && (active.length === 0
          ? <div className="empty-state"><div className="emoji">🏍️</div><h3>No active delivery</h3><p>Accept an order to start delivering</p></div>
          : active.map(o => (
            <div key={o.id} className="card" style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>#{o.id}</span>
                <span className="status-pill status-Delivering">On the Way</span>
              </div>
              <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>👤 {o.customer}</p>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>📞 {o.phone}</p>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 12 }}>📍 {o.address}</p>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8, marginBottom: 12 }}>
                {o.items.map((item, i) => <p key={i} style={{ fontSize: 12, color: 'var(--text2)' }}>{item.name} × {item.qty}</p>)}
              </div>
              <button className="btn-gold" onClick={() => markDelivered(o.id)} style={{ padding: '10px', fontSize: 13, background: 'var(--green)' }}>✅ Mark as Delivered</button>
            </div>
          )))}

        {tab === 'completed' && (completed.length === 0
          ? <div className="empty-state"><div className="emoji">📦</div><h3>No completed deliveries</h3></div>
          : completed.map(o => (
            <div key={o.id} className="card" style={{ marginBottom: 10, opacity: 0.8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>#{o.id}</span>
                <span className="status-pill status-Delivered">Delivered</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 6 }}>👤 {o.customer} · 📍 {o.address}</p>
              <p style={{ fontSize: 13, color: 'var(--green)', marginTop: 4, fontWeight: 600 }}>+₨50 earned</p>
            </div>
          )))}
      </div>

      <nav className="bottom-nav">
        {['available', 'active', 'completed'].map(t => (
          <button key={t} className={`nav-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            <span>{t === 'available' ? '📋' : t === 'active' ? '🏍️' : '✅'}</span>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
        <button className="nav-item" onClick={logout}><span>🚪</span>Logout</button>
      </nav>
    </div>
  );
}
