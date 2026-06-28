import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { USERS, CATEGORIES } from '../../data/data';

export default function AdminApp() {
  const { orders, updateOrderStatus, menu, updateMenuItem, addMenuItem, deleteMenuItem, logout, currentUser } = useApp();
  const [tab, setTab] = useState('dashboard');
  const [editingItem, setEditingItem] = useState(null);
  const [newItem, setNewItem] = useState({ name: '', category: 'Starters', price: '', emoji: '🍽️', description: '', popular: false });
  const [showAddMenu, setShowAddMenu] = useState(false);

  const totalRevenue = orders.filter(o => o.status === 'Delivered').reduce((sum, o) => sum + o.total, 0);
  const pending = orders.filter(o => o.status === 'Pending').length;
  const delivered = orders.filter(o => o.status === 'Delivered').length;
  const riders = USERS.filter(u => u.role === 'rider');

  const statusOptions = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  return (
    <div>
      <div className="header" style={{ background: '#1A0D00' }}>
        <div>
          <h2>👑 Admin Panel</h2>
          <p style={{ fontSize: 12, color: 'var(--gold)' }}>Royal Inn Control</p>
        </div>
        <button onClick={logout} style={{ background: 'none', color: 'var(--text2)', fontSize: 13 }}>Logout</button>
      </div>

      <div style={{ display: 'flex', overflowX: 'auto', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
        {[
          { key: 'dashboard', icon: '📊', label: 'Dashboard' },
          { key: 'orders', icon: '📋', label: 'Orders' },
          { key: 'menu', icon: '🍽️', label: 'Menu' },
          { key: 'riders', icon: '🏍️', label: 'Riders' },
          { key: 'customers', icon: '👥', label: 'Customers' },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            style={{ flexShrink: 0, background: 'none', color: tab === t.key ? 'var(--gold)' : 'var(--text2)', borderBottom: tab === t.key ? '2px solid var(--gold)' : '2px solid transparent', padding: '10px 16px', fontSize: 12, fontWeight: 600 }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: '16px 16px 80px' }}>
        {tab === 'dashboard' && (
          <div>
            <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>Today's Overview</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
              {[
                { label: 'Total Orders', value: orders.length, icon: '📋' },
                { label: 'Revenue', value: `₨${totalRevenue}`, icon: '💰' },
                { label: 'Pending', value: pending, icon: '⏳' },
                { label: 'Delivered', value: delivered, icon: '✅' },
              ].map(s => (
                <div key={s.label} className="card" style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: 24 }}>{s.icon}</p>
                  <p style={{ fontSize: 20, fontWeight: 700, color: 'var(--gold)' }}>{s.value}</p>
                  <p style={{ fontSize: 11, color: 'var(--text2)' }}>{s.label}</p>
                </div>
              ))}
            </div>
            <h3 style={{ fontFamily: 'Poppins', marginBottom: 10 }}>Recent Orders</h3>
            {orders.slice(0, 5).map(o => (
              <div key={o.id} className="card" style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--gold)' }}>#{o.id} · {o.customer}</p>
                  <p style={{ fontSize: 11, color: 'var(--text2)' }}>₨{o.total} · {o.payment}</p>
                </div>
                <span className={`status-pill status-${o.status.replace(/ /g, '\\ ')}`}>{o.status}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'orders' && (
          <div>
            <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>All Orders ({orders.length})</h3>
            {orders.map(o => (
              <div key={o.id} className="card" style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ color: 'var(--gold)', fontWeight: 600 }}>#{o.id}</span>
                  <span style={{ fontSize: 12, color: 'var(--text2)' }}>{o.time}</span>
                </div>
                <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{o.customer}</p>
                <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 6 }}>📍 {o.address} · {o.payment}</p>
                <div style={{ marginBottom: 8 }}>
                  {o.items.map((item, i) => <p key={i} style={{ fontSize: 12, color: 'var(--text2)' }}>{item.name} × {item.qty}</p>)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: 'var(--gold)' }}>₨{o.total}</span>
                  <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}
                    style={{ background: 'var(--bg3)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 8, padding: '4px 8px', fontSize: 12 }}>
                    {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'menu' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontFamily: 'Poppins' }}>Menu ({menu.length} items)</h3>
              <button className="btn-gold" onClick={() => setShowAddMenu(!showAddMenu)} style={{ width: 'auto', padding: '8px 14px', fontSize: 13 }}>+ Add Item</button>
            </div>

            {showAddMenu && (
              <div className="card" style={{ marginBottom: 14 }}>
                <h4 style={{ marginBottom: 10 }}>New Menu Item</h4>
                {[
                  { key: 'name', placeholder: 'Item name', type: 'text' },
                  { key: 'price', placeholder: 'Price (₨)', type: 'number' },
                  { key: 'emoji', placeholder: 'Emoji', type: 'text' },
                  { key: 'description', placeholder: 'Description', type: 'text' },
                ].map(f => (
                  <input key={f.key} className="input-field" type={f.type} placeholder={f.placeholder} value={newItem[f.key]}
                    onChange={e => setNewItem(p => ({ ...p, [f.key]: e.target.value }))} style={{ marginBottom: 8 }} />
                ))}
                <select className="input-field" value={newItem.category} onChange={e => setNewItem(p => ({ ...p, category: e.target.value }))} style={{ marginBottom: 10 }}>
                  {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                </select>
                <button className="btn-gold" onClick={() => { addMenuItem({ ...newItem, price: Number(newItem.price) }); setShowAddMenu(false); setNewItem({ name: '', category: 'Starters', price: '', emoji: '🍽️', description: '', popular: false }); }}>Add to Menu</button>
              </div>
            )}

            {menu.map(item => (
              <div key={item.id} className="card" style={{ marginBottom: 8 }}>
                {editingItem?.id === item.id ? (
                  <div>
                    <input className="input-field" value={editingItem.name} onChange={e => setEditingItem(p => ({ ...p, name: e.target.value }))} style={{ marginBottom: 6 }} />
                    <input className="input-field" type="number" value={editingItem.price} onChange={e => setEditingItem(p => ({ ...p, price: Number(e.target.value) }))} style={{ marginBottom: 8 }} />
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn-gold" onClick={() => { updateMenuItem(item.id, editingItem); setEditingItem(null); }} style={{ padding: '8px' }}>Save</button>
                      <button className="btn-outline" onClick={() => setEditingItem(null)} style={{ padding: '8px' }}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{item.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</p>
                      <p style={{ fontSize: 13, color: 'var(--gold)' }}>₨{item.price} · {item.category}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setEditingItem(item)} style={{ background: 'var(--bg3)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', fontSize: 12 }}>Edit</button>
                      <button onClick={() => deleteMenuItem(item.id)} style={{ background: '#2B0D0D', color: 'var(--red)', border: '1px solid var(--red)', borderRadius: 8, padding: '6px 10px', fontSize: 12 }}>Del</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'riders' && (
          <div>
            <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>Riders ({riders.length})</h3>
            {riders.map(r => (
              <div key={r.id} className="card" style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🏍️</div>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 600 }}>{r.name}</p>
                    <p style={{ fontSize: 13, color: 'var(--text2)' }}>📞 {r.phone}</p>
                    <p style={{ fontSize: 13, color: 'var(--text2)' }}>🏍️ {r.bike} · ⭐ {r.rating} · {r.deliveries} deliveries</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'customers' && (
          <div>
            <h3 style={{ fontFamily: 'Poppins', marginBottom: 12 }}>Customers</h3>
            {USERS.filter(u => u.role === 'customer').map(u => (
              <div key={u.id} className="card" style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👤</div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600 }}>{u.name}</p>
                    <p style={{ fontSize: 13, color: 'var(--text2)' }}>📞 {u.phone}</p>
                    <p style={{ fontSize: 13, color: 'var(--text2)' }}>📍 {u.address}</p>
                    <p style={{ fontSize: 12, color: 'var(--gold)' }}>Orders: {orders.filter(o => o.phone === u.phone).length}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
