import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { loginRequest,
  //  registerRequest,
    meRequest, logoutRequest } from "../api/userApi";

export const AuthContext = createContext({
  isAuthenticated: false,
  token: null,
  user: null,
  loading: false,
  login: async () => {},
  // register: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("authToken"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const isAuthenticated = Boolean(token);

  const persistToken = useCallback((newToken) => {
    setToken(newToken);
    if (newToken) localStorage.setItem("authToken", newToken);
    else localStorage.removeItem("authToken");
  }, []);

  const refreshUser = useCallback(async () => {
    if (!token) {
      setUser(null);
      return null;
    }
    try {
      const res = await meRequest();
      const data = res?.data || res;
      setUser(data || null);
      return data;
    } catch (e) {
      // token invalid
      persistToken(null);
      setUser(null);
      return null;
    }
  }, [token, persistToken]);

  useEffect(() => {
    // On mount or token change, try to fetch user
    refreshUser();
  }, [refreshUser]);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    try {
      const res = await loginRequest({ email, password });
      const extracted = res?.data?.token || res?.token;
      if (extracted) {
        persistToken(extracted);
        await refreshUser();
        return { success: true };
      }
      return { success: false, message: "Invalid response" };
    } catch (e) {
      return { success: false, message: e?.response?.data?.message || e.message };
    } finally {
      setLoading(false);
    }
  }, [persistToken, refreshUser]);

  const register = useCallback(async ({ name, email, password }) => {
    setLoading(true);
    try {
      const res = await registerRequest({ name, email, password });
      return { success: true, data: res?.data || res };
    } catch (e) {
      return { success: false, message: e?.response?.data?.message || e.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try { await logoutRequest(); } catch (_e) {}
    persistToken(null);
    setUser(null);
  }, [persistToken]);

  const value = useMemo(() => ({
    isAuthenticated,
    token,
    user,
    loading,
    login,
    // register,
    logout,
    refreshUser,
  }), [isAuthenticated, token, user, loading, login, register, logout, refreshUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


