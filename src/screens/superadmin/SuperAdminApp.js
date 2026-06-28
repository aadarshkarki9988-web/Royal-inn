import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RESTAURANT, DELIVERY_FEE } from '../../data/data';

export default function SuperAdminApp() {
  const { orders, menu, logout } = useApp();
  const [deliveryFee, setDeliveryFee] = useState(DELIVERY_FEE);
  const [announcement, setAnnouncement] = useState('');
  const [sent, setSent] = useState(false);

  const totalRevenue = orders.filter(o => o.status === 'Delivered').reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;

  return (
    <div>
      <div className="header" style={{ background: '#0D001A' }}>
        <div>
          <h2>🖥️ Super Admin</h2>
          <p style={{ fontSize: 12, color: '#A855F7' }}>Full Control Panel</p>
        </div>
        <button onClick={logout} style={{ background: 'none', color: 'var(--text2)', fontSize: 13 }}>Logout</button>
      </div>

      <div style={{ padding: '16px 16px 40px' }}>
        <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>📊 App Statistics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          {[
            { label: 'Total Orders', value: totalOrders, icon: '📋' },
            { label: 'Total Revenue', value: `₨${totalRevenue}`, icon: '💰' },
            { label: 'Menu Items', value: menu.length, icon: '🍽️' },
            { label: 'Delivery Fee', value: `₨${deliveryFee}`, icon: '🏍️' },
          ].map(s => (
            <div key={s.label} className="card" style={{ textAlign: 'center', borderColor: '#7C3AED' }}>
              <p style={{ fontSize: 24 }}>{s.icon}</p>
              <p style={{ fontSize: 20, fontWeight: 700, color: '#A855F7' }}>{s.value}</p>
              <p style={{ fontSize: 11, color: 'var(--text2)' }}>{s.label}</p>
            </div>
          ))}
        </div>

        <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>⚙️ App Settings</h3>
        <div className="card" style={{ marginBottom: 16, borderColor: '#7C3AED' }}>
          <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Restaurant Info</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p style={{ fontSize: 13, color: 'var(--text2)' }}>🏮 {RESTAURANT.name}</p>
            <p style={{ fontSize: 13, color: 'var(--text2)' }}>📍 {RESTAURANT.address}</p>
            <p style={{ fontSize: 13, color: 'var(--text2)' }}>📞 {RESTAURANT.phone}</p>
            <p style={{ fontSize: 13, color: 'var(--text2)' }}>🕐 {RESTAURANT.hours}</p>
            <p style={{ fontSize: 13, color: 'var(--text2)' }}>⭐ {RESTAURANT.rating} ({RESTAURANT.reviews} reviews)</p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 16, borderColor: '#7C3AED' }}>
          <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Delivery Fee</p>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <input className="input-field" type="number" value={deliveryFee} onChange={e => setDeliveryFee(Number(e.target.value))} style={{ flex: 1 }} />
            <button style={{ background: '#7C3AED', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 16px', fontWeight: 600 }}>Save</button>
          </div>
        </div>

        <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>📣 Send Announcement</h3>
        <div className="card" style={{ marginBottom: 16, borderColor: '#7C3AED' }}>
          <textarea className="input-field" placeholder="Write announcement to all customers..." value={announcement}
            onChange={e => setAnnouncement(e.target.value)} rows={3} style={{ resize: 'none', marginBottom: 10 }} />
          <button style={{ background: '#7C3AED', color: '#fff', border: 'none', borderRadius: 10, padding: '12px', width: '100%', fontWeight: 600 }}
            onClick={() => { setSent(true); setAnnouncement(''); setTimeout(() => setSent(false), 3000); }}>
            {sent ? '✅ Sent!' : '📣 Send to All Customers'}
          </button>
        </div>

        <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>📈 Revenue Breakdown</h3>
        <div className="card" style={{ borderColor: '#7C3AED' }}>
          {['eSewa', 'Khalti', 'Cash on Delivery'].map(method => {
            const methodOrders = orders.filter(o => o.payment === method && o.status === 'Delivered');
            const methodRevenue = methodOrders.reduce((sum, o) => sum + o.total, 0);
            return (
              <div key={method} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13 }}>{method === 'eSewa' ? '💚' : method === 'Khalti' ? '💜' : '💵'} {method}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#A855F7' }}>₨{methodRevenue} ({methodOrders.length} orders)</span>
              </div>
            );
          })}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, fontWeight: 700 }}>
            <span>Total</span>
            <span style={{ color: '#A855F7' }}>₨{totalRevenue}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
