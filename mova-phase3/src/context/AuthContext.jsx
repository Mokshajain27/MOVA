import React, { createContext, useContext, useState } from 'react';
import { users } from '../data/mockData';

const AuthContext = createContext(null);
const KEY = 'mova.demoUser';

function restore() {
  try {
    const email = sessionStorage.getItem(KEY);
    return users.find((u) => u.email === email) || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(restore);

  const login = (u) => {
    try { sessionStorage.setItem(KEY, u.email); } catch { /* storage unavailable */ }
    setUser(u);
  };
  const logout = () => {
    try { sessionStorage.removeItem(KEY); } catch { /* storage unavailable */ }
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
