/**
 * Auth Context
 * Provides admin authentication state (token, admin info) to the entire app.
 * Persists session in localStorage under the key 'sd_admin_token'.
 */

import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Initialize state from localStorage to persist login across page refreshes
  const [token, setToken] = useState(() => localStorage.getItem('sd_admin_token'));
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem('sd_admin_info');
    return stored ? JSON.parse(stored) : null;
  });

  /**
   * Login: stores token and admin info in state and localStorage
   */
  const login = useCallback((newToken, adminInfo) => {
    localStorage.setItem('sd_admin_token', newToken);
    localStorage.setItem('sd_admin_info', JSON.stringify(adminInfo));
    setToken(newToken);
    setAdmin(adminInfo);
  }, []);

  /**
   * Logout: clears token and admin info from state and localStorage
   */
  const logout = useCallback(() => {
    localStorage.removeItem('sd_admin_token');
    localStorage.removeItem('sd_admin_info');
    setToken(null);
    setAdmin(null);
  }, []);

  const isAuthenticated = Boolean(token);

  return (
    <AuthContext.Provider value={{ token, admin, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook: useAuth
 * Provides easy access to auth context throughout the app.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
