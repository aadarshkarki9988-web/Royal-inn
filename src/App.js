import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LoginScreen from './screens/LoginScreen';
import CustomerApp from './screens/customer/CustomerApp';
import RiderApp from './screens/rider/RiderApp';
import AdminApp from './screens/admin/AdminApp';
import SuperAdminApp from './screens/superadmin/SuperAdminApp';
import './App.css';

function Router() {
  const { currentUser, screen } = useApp();
  if (!currentUser) return <LoginScreen />;
  if (currentUser.role === 'customer') return <CustomerApp />;
  if (currentUser.role === 'rider') return <RiderApp />;
  if (currentUser.role === 'admin') return <AdminApp />;
  if (currentUser.role === 'superadmin') return <SuperAdminApp />;
  return <LoginScreen />;
}

export default function App() {
  return (
    <AppProvider>
      <div className="app-shell">
        <Router />
      </div>
    </AppProvider>
  );
}
