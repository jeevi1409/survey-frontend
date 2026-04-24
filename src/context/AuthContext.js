import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { login as apiLogin, verifyOTP as apiVerifyOTP, logout as apiLogout } from '../api/auth.api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on app launch
  useEffect(() => {
    (async () => {
      try {
        const savedToken = await SecureStore.getItemAsync('token');
        const savedUser = await SecureStore.getItemAsync('user');
        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
        }
      } catch (_) {}
      setLoading(false);
    })();
  }, []);

  const saveSession = async (tokenVal, userData) => {
    await SecureStore.setItemAsync('token', tokenVal);
    await SecureStore.setItemAsync('user', JSON.stringify(userData));
    setToken(tokenVal);
    setUser(userData);
  };

  const loginWithPassword = async (credentials, coords) => {
    const res = await apiLogin({ ...credentials, ...coords });
    await saveSession(res.data.token, res.data.data);
    return res.data.data;
  };

  const loginWithOTP = async (mobile, otp, coords) => {
    const res = await apiVerifyOTP({ mobile, otp, ...coords });
    await saveSession(res.data.token, res.data.data);
    return res.data.data;
  };

  const logout = async () => {
    try { await apiLogout(); } catch (_) {}
    await SecureStore.deleteItemAsync('token');
    await SecureStore.deleteItemAsync('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, loginWithPassword, loginWithOTP, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);