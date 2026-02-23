import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import { loginRequest, meRequest, registerRequest } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const token = localStorage.getItem("confession_token");
        if (!token) {
          setLoading(false);
          return;
        }

        const { data } = await meRequest();
        setUser(data.user);
      } catch (_error) {
        localStorage.removeItem("confession_token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const login = async (payload) => {
    const { data } = await loginRequest(payload);
    localStorage.setItem("confession_token", data.token);
    setUser(data.user);
    toast.success("Logged in");
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await registerRequest(payload);
    localStorage.setItem("confession_token", data.token);
    setUser(data.user);
    toast.success("Account created");
    return data.user;
  };

  const loginWithToken = async (token) => {
    localStorage.setItem("confession_token", token);
    const { data } = await meRequest();
    setUser(data.user);
    toast.success("Google login successful");
  };

  const logout = () => {
    localStorage.removeItem("confession_token");
    setUser(null);
    toast.success("Logged out");
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout, loginWithToken, setUser }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
