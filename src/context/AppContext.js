import React, { createContext, useContext, useState } from 'react';
import { USERS, SAMPLE_ORDERS, MENU } from '../data/data';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(SAMPLE_ORDERS);
  const [menu, setMenu] = useState(MENU);
  const [screen, setScreen] = useState('login');

  const login = (phone, password, role) => {
    const user = USERS.find(u => u.phone === phone && u.password === password && u.role === role);
    if (user) {
      setCurrentUser(user);
      if (role === 'customer') setScreen('home');
      else if (role === 'rider') setScreen('rider-home');
      else if (role === 'admin') setScreen('admin-dashboard');
      else if (role === 'superadmin') setScreen('super-dashboard');
      return true;
    }
    return false;
  };

  const logout = () => { setCurrentUser(null); setCart([]); setScreen('login'); };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(c => c.id !== id));
  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty } : c));
  };

  const placeOrder = (address, payment) => {
    const newOrder = {
      id: `RI${String(orders.length + 1).padStart(3, '0')}`,
      customer: currentUser.name,
      phone: currentUser.phone,
      items: cart.map(c => ({ name: c.name, qty: c.qty, price: c.price })),
      total: cart.reduce((sum, c) => sum + c.price * c.qty, 0) + 50,
      status: 'Pending',
      payment,
      address,
      time: new Date().toLocaleString(),
      rider: null,
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    return newOrder.id;
  };

  const updateOrderStatus = (id, status) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  const updateMenuItem = (id, updates) => setMenu(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  const addMenuItem = (item) => setMenu(prev => [...prev, { ...item, id: Date.now() }]);
  const deleteMenuItem = (id) => setMenu(prev => prev.filter(m => m.id !== id));

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <AppContext.Provider value={{
      currentUser, login, logout, cart, addToCart, removeFromCart, updateQty,
      cartTotal, cartCount, placeOrder, orders, updateOrderStatus,
      menu, updateMenuItem, addMenuItem, deleteMenuItem, screen, setScreen
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
