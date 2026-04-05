import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import App from './App';
import './index.css';

// Seed a demo user for first-time visitors
const USERS_KEY = 'pp_users';
const existingUsers = (() => { try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); } catch { return []; } })();
if (!existingUsers.find(u => u.email === 'demo@pickleparadise.in')) {
  existingUsers.push({
    id: 'usr_demo',
    name: 'Demo User',
    email: 'demo@pickleparadise.in',
    phone: '9876543210',
    password: 'demo1234',
    avatar: 'D',
    createdAt: new Date().toISOString(),
    addresses: [
      {
        id: 'addr_demo_1',
        name: 'Demo User',
        phone: '9876543210',
        line1: '24, Chandni Chowk',
        line2: 'Near Red Fort',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110006',
        type: 'Home',
      }
    ],
    orders: [],
    wishlist: [1, 5, 8],
  });
  localStorage.setItem(USERS_KEY, JSON.stringify(existingUsers));
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
