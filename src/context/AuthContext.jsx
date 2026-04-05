import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'pp_auth';
const USERS_KEY = 'pp_users';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch {}
    }
    setLoading(false);
  }, []);

  const getUsers = () => {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); } catch { return []; }
  };

  const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const login = (email, password) => {
    const users = getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, error: 'Invalid email or password' };
    const { password: _, ...safeUser } = found;
    const sessionUser = { ...safeUser, token: `tok_${Date.now()}` };
    setUser(sessionUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
    return { success: true };
  };

  const register = ({ name, email, phone, password }) => {
    const users = getUsers();
    if (users.find(u => u.email === email)) return { success: false, error: 'Email already registered' };
    const newUser = {
      id: `usr_${Date.now()}`,
      name,
      email,
      phone,
      password,
      avatar: name.charAt(0).toUpperCase(),
      createdAt: new Date().toISOString(),
      addresses: [],
      orders: [],
      wishlist: [],
    };
    saveUsers([...users, newUser]);
    const { password: _, ...safeUser } = newUser;
    const sessionUser = { ...safeUser, token: `tok_${Date.now()}` };
    setUser(sessionUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    // Also update in users store
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates };
      saveUsers(users);
    }
  };

  const addOrder = (order) => {
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      const orders = [...(users[idx].orders || []), order];
      users[idx] = { ...users[idx], orders };
      saveUsers(users);
      updateUser({ orders });
    }
  };

  const addAddress = (address) => {
    const addresses = [...(user.addresses || []), { ...address, id: `addr_${Date.now()}` }];
    updateUser({ addresses });
  };

  const toggleWishlist = (productId) => {
    const wishlist = user.wishlist || [];
    const updated = wishlist.includes(productId)
      ? wishlist.filter(id => id !== productId)
      : [...wishlist, productId];
    updateUser({ wishlist: updated });
    return !wishlist.includes(productId);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, addOrder, addAddress, toggleWishlist }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
