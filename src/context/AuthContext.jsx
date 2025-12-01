// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

// 1. Tạo Context
const AuthContext = createContext();

// 2. Tạo Provider (Nhà cung cấp)
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  // Load user từ token khi app khởi động
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const response = await axios.get(`${API_URL}/auth/profile`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setCurrentUser(response.data);
        } catch (error) {
          console.error("Failed to load user:", error);
          localStorage.removeItem("token");
          setToken(null);
        }
      }
      setLoading(false);
    };
    loadUser();
  }, [token]);

  // Hàm đăng nhập
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password
      });
      
      const { token: newToken, user } = response.data;
      
      // Lưu token vào localStorage và state
      localStorage.setItem("token", newToken);
      setToken(newToken);
      setCurrentUser(user);
      
      return true;
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      return false;
    }
  };

  // Hàm đăng ký
  const register = async (name, email, password, username) => {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        email,
        username: username || email.split("@")[0],
        password,
        name
      });
      
      const { token: newToken, user } = response.data;
      
      // Lưu token vào localStorage và state
      localStorage.setItem("token", newToken);
      setToken(newToken);
      setCurrentUser(user);
      
      return true;
    } catch (error) {
      console.error("Register error:", error.response?.data || error.message);
      return false;
    }
  };

  // Hàm đăng xuất
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setCurrentUser(null);
  };

  // 3. Tạo giá trị (value) để cung cấp cho toàn bộ ứng dụng
  const value = {
    currentUser,
    token,
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 4. Tạo "Lối tắt" (Custom Hook)
export const useAuth = () => {
  return useContext(AuthContext);
};
