import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RESTAURANT, CATEGORIES, DELIVERY_FEE } from '../../data/data';

function HomeScreen({ setTab }) {
  const { menu, addToCart, cartCount } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [photoIdx, setPhotoIdx] = useState(0);

  const filtered = activeCategory === 'All' ? menu : menu.filter(m => m.category === activeCategory);
  const popular = menu.filter(m => m.popular).slice(0, 4);

  return (
    <div className="screen">
      <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
        <img src={RESTAURANT.photos[photoIdx]} alt="Royal Inn" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.4s' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, var(--bg) 100%)' }} />
        <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
          <h1 style={{ fontFamily: 'Poppins', fontSize: 22, fontWeight: 700 }}>🏮 {RESTAURANT.name}</h1>
          <p style={{ color: 'var(--gold)', fontSize: 13 }}>{RESTAURANT.tagline}</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, color: 'var(--text2)' }}>⭐ {RESTAURANT.rating} ({RESTAURANT.reviews})</span>
            <span style={{ fontSize: 12, color: 'var(--text2)' }}>🕐 {RESTAURANT.hours}</span>
            <span style={{ fontSize: 12, color: '#2EA043' }}>● Open</span>
          </div>
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 6 }}>
          {RESTAURANT.photos.map((_, i) => (
            <button key={i} onClick={() => setPhotoIdx(i)}
              style={{ width: 8, height: 8, borderRadius: '50%', background: i === photoIdx ? 'var(--gold)' : 'rgba(255,255,255,0.4)', border: 'none', padding: 0 }} />
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 16px 8px' }}>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{
                background: activeCategory === cat ? 'var(--gold)' : 'var(--bg3)',
                color: activeCategory === cat ? '#000' : 'var(--text2)',
                border: '1px solid var(--border)', borderRadius: 20, padding: '6px 14px',
                fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0
              }}>{cat}</button>
          ))}
        </div>
      </div>

      {activeCategory === 'All' && (
        <div style={{ padding: '0 16px 8px' }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 10, marginTop: 4 }}>🔥 Popular Items</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {popular.map(item => <MenuCard key={item.id} item={item} onAdd={() => addToCart(item)} />)}
          </div>
          <h3 style={{ fontSize: 16, fontWeight: 600, margin: '16px 0 10px' }}>📋 Full Menu</h3>
        </div>
      )}

      <div style={{ padding: '0 16px' }}>
        {activeCategory !== 'All' && <h3 style={{ fontSize: 16, fontWeight: 600, margin: '8px 0 10px' }}>{activeCategory}</h3>}
        {filtered.map(item => <MenuListItem key={item.id} item={item} onAdd={() => addToCart(item)} />)}
      </div>

      {cartCount > 0 && (
        <div style={{ position: 'fixed', bottom: 70, left: '50%', transform: 'translateX(-50%)', width: 'calc(100% - 32px)', maxWidth: 398, zIndex: 90 }}>
          <button className="btn-gold" onClick={() => setTab('cart')}
            style={{ borderRadius: 14, boxShadow: '0 4px 20px rgba(255,140,0,0.4)' }}>
            🛒 View Cart ({cartCount} items) →
          </button>
        </div>
      )}
    </div>
  );
}

function MenuCard({ item, onAdd }) {
  return (
    <div className="card" style={{ padding: 12, position: 'relative' }}>
      <div style={{ fontSize: 36, marginBottom: 6, textAlign: 'center' }}>{item.emoji}</div>
      {item.popular && <span className="badge" style={{ position: 'absolute', top: 8, right: 8, fontSize: 9 }}>HOT</span>}
      <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 2, lineHeight: 1.3 }}>{item.name}</p>
      <p style={{ fontSize: 13, color: 'var(--gold)', fontWeight: 600, marginBottom: 8 }}>₨{item.price}</p>
      <button onClick={onAdd} style={{ background: 'var(--gold)', color: '#000', border: 'none', borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 600, width: '100%' }}>+ Add</button>
    </div>
  );
}

function MenuListItem({ item, onAdd }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ fontSize: 36, flexShrink: 0 }}>{item.emoji}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <p style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</p>
          {item.popular && <span className="badge" style={{ fontSize: 9 }}>HOT</span>}
        </div>
        <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{item.description}</p>
        <p style={{ fontSize: 14, color: 'var(--gold)', fontWeight: 600, marginTop: 4 }}>₨{item.price}</p>
      </div>
      <button onClick={onAdd} style={{ background: 'var(--gold)', color: '#000', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>+</button>
    </div>
  );
}

function CartScreen({ setTab }) {
  const { cart, updateQty, removeFromCart, cartTotal, placeOrder } = useApp();
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery');
  const [ordered, setOrdered] = useState(null);

  if (ordered) {
    return (
      <div style={{ padding: 24, textAlign: 'center', paddingTop: 80 }}>
        <div style={{ fontSize: 80 }}>✅</div>
        <h2 style={{ fontFamily: 'Poppins', marginTop: 16, marginBottom: 8 }}>Order Placed!</h2>
        <p style={{ color: 'var(--text2)', marginBottom: 8 }}>Order ID: <strong style={{ color: 'var(--gold)' }}>{ordered}</strong></p>
        <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>We're preparing your food 🍽️</p>
        <button className="btn-gold" onClick={() => { setOrdered(null); setTab('orders'); }}>Track Order →</button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="empty-state">
        <div className="emoji">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some delicious items from the menu!</p>
        <button className="btn-gold" onClick={() => setTab('home')} style={{ marginTop: 20, width: 'auto', padding: '12px 24px' }}>Browse Menu →</button>
      </div>
    );
  }

  const handleOrder = () => {
    if (!address) { alert('Please enter delivery address'); return; }
    const id = placeOrder(address, payment);
    setOrdered(id);
  };

  return (
    <div className="screen" style={{ padding: '16px 16px 100px' }}>
      <h2 style={{ fontFamily: 'Poppins', marginBottom: 16 }}>🛒 Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: 28 }}>{item.emoji}</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</p>
            <p style={{ fontSize: 13, color: 'var(--gold)' }}>₨{item.price} × {item.qty}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ background: 'var(--bg3)', color: 'var(--text)', borderRadius: 8, width: 28, height: 28, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
            <span style={{ fontSize: 14, fontWeight: 600, minWidth: 16, textAlign: 'center' }}>{item.qty}</span>
            <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ background: 'var(--gold)', color: '#000', borderRadius: 8, width: 28, height: 28, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
          </div>
        </div>
      ))}

      <div className="card" style={{ marginTop: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ color: 'var(--text2)' }}>Subtotal</span><span>₨{cartTotal}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ color: 'var(--text2)' }}>Delivery Fee</span><span>₨{DELIVERY_FEE}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: 8, fontWeight: 700, fontSize: 16 }}>
          <span>Total</span><span style={{ color: 'var(--gold)' }}>₨{cartTotal + DELIVERY_FEE}</span>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <label style={{ fontSize: 13, color: 'var(--text2)', display: 'block', marginBottom: 6 }}>Delivery Address</label>
        <input className="input-field" placeholder="Enter your address" value={address} onChange={e => setAddress(e.target.value)} />
      </div>

      <div style={{ marginTop: 16 }}>
        <label style={{ fontSize: 13, color: 'var(--text2)', display: 'block', marginBottom: 8 }}>Payment Method</label>
        {['eSewa', 'Khalti', 'Cash on Delivery'].map(p => (
          <button key={p} onClick={() => setPayment(p)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10, width: '100%',
              background: payment === p ? 'rgba(255,140,0,0.1)' : 'var(--bg3)',
              border: payment === p ? '1.5px solid var(--gold)' : '1px solid var(--border)',
              borderRadius: 10, padding: '12px 14px', marginBottom: 8, color: 'var(--text)', fontSize: 14, fontWeight: 500
            }}>
            <span style={{ fontSize: 20 }}>{p === 'eSewa' ? '💚' : p === 'Khalti' ? '💜' : '💵'}</span>
            {p}
            {payment === p && <span style={{ marginLeft: 'auto', color: 'var(--gold)' }}>✓</span>}
          </button>
        ))}
      </div>

      <button className="btn-gold" onClick={handleOrder} style={{ marginTop: 16 }}>Place Order →</button>
    </div>
  );
}

function OrdersScreen() {
  const { orders, currentUser } = useApp();
  const myOrders = orders.filter(o => o.phone === currentUser.phone);

  const statusSteps = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

  if (myOrders.length === 0) {
    return <div className="empty-state"><div className="emoji">📦</div><h3>No orders yet</h3><p>Your orders will appear here</p></div>;
  }

  return (
    <div style={{ padding: '16px 16px 100px' }}>
      <h2 style={{ fontFamily: 'Poppins', marginBottom: 16 }}>📦 My Orders</h2>
      {myOrders.map(order => (
        <div key={order.id} className="card" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gold)' }}>#{order.id}</span>
            <span className={`status-pill status-${order.status.replace(/ /g, '\\ ')}`}>{order.status}</span>
          </div>
          <div style={{ marginBottom: 8 }}>
            {order.items.map((item, i) => (
              <p key={i} style={{ fontSize: 13, color: 'var(--text2)' }}>{item.name} × {item.qty}</p>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span style={{ color: 'var(--text2)' }}>{order.payment}</span>
            <span style={{ fontWeight: 700, color: 'var(--gold)' }}>₨{order.total}</span>
          </div>
          {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', gap: 0 }}>
                {statusSteps.map((step, i) => {
                  const current = statusSteps.indexOf(order.status);
                  return (
                    <div key={step} style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: i <= current ? 'var(--gold)' : 'var(--border)', margin: '0 auto 4px' }} />
                      <p style={{ fontSize: 8, color: i <= current ? 'var(--gold)' : 'var(--text2)', lineHeight: 1.2 }}>{step}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {order.rider && <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8 }}>🏍️ Rider: {order.rider}</p>}
          <p style={{ fontSize: 11, color: 'var(--text2)', marginTop: 4 }}>🕐 {order.time}</p>
        </div>
      ))}
    </div>
  );
}

function ProfileScreen() {
  const { currentUser, logout } = useApp();
  return (
    <div style={{ padding: '24px 16px 100px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 12px' }}>👤</div>
        <h2 style={{ fontFamily: 'Poppins' }}>{currentUser.name}</h2>
        <p style={{ color: 'var(--text2)' }}>{currentUser.phone}</p>
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>Address</p>
        <p style={{ fontSize: 15 }}>{currentUser.address || 'Not set'}</p>
      </div>
      <div className="card" style={{ marginBottom: 20 }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>About Royal Inn</p>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>📍 {RESTAURANT.address}</p>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>📞 {RESTAURANT.phone}</p>
        <p style={{ fontSize: 13, color: 'var(--text2)' }}>🕐 {RESTAURANT.hours}</p>
      </div>
      <button onClick={logout} className="btn-outline" style={{ width: '100%', color: 'var(--red)', borderColor: 'var(--red)' }}>Logout</button>
    </div>
  );
}

export default function CustomerApp() {
  const [tab, setTab] = useState('home');
  const { cartCount } = useApp();

  const tabs = [
    { key: 'home', label: 'Menu', icon: '🍽️' },
    { key: 'cart', label: 'Cart', icon: '🛒' },
    { key: 'orders', label: 'Orders', icon: '📦' },
    { key: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <div>
      {tab === 'home' && <HomeScreen setTab={setTab} />}
      {tab === 'cart' && <CartScreen setTab={setTab} />}
      {tab === 'orders' && <OrdersScreen />}
      {tab === 'profile' && <ProfileScreen />}

      <nav className="bottom-nav">
        {tabs.map(t => (
          <button key={t.key} className={`nav-item ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <span>{t.icon}{t.key === 'cart' && cartCount > 0 ? ` (${cartCount})` : ''}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
