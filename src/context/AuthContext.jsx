// src/context/AuthContext.jsx
import React, { createContext, useState, useContext } from "react";

// 1. Tạo Context
const AuthContext = createContext();

// 2. Tạo Provider (Nhà cung cấp)
export function AuthProvider({ children }) {
  // State để lưu trữ người dùng hiện tại
  // Ban đầu là null (chưa ai đăng nhập)
  const [currentUser, setCurrentUser] = useState(null);

  // --- CÁC HÀM "GIẢ" (MOCK) ĐỂ MÔ PHỎNG ---

  // Hàm đăng nhập
  const login = (email, password) => {
    // Logic "giả": Chỉ cần email/pass này là đăng nhập thành công
    if (email === "user@test.com" && password === "123") {
      const mockUser = {
        id: "u1",
        name: "Khách Hàng Test",
        email: "user@test.com",
      };
      setCurrentUser(mockUser); // <-- Lưu thông tin người dùng vào state
      return true; // Báo thành công
    }
    return false; // Báo thất bại
  };

  // Hàm đăng ký
  const register = (name, email, password) => {
    // Logic "giả": Chỉ cần 'alert' và báo thành công
    // (Trong dự án thật, API sẽ lưu cái này vào MongoDB)
    console.log("Đã đăng ký:", name, email, password);
    return true; // Giả sử luôn đăng ký thành công
  };

  // Hàm đăng xuất
  const logout = () => {
    setCurrentUser(null); // <-- Xóa thông tin người dùng
  };

  // 3. Tạo giá trị (value) để cung cấp cho toàn bộ ứng dụng
  const value = {
    currentUser, // Thông tin người dùng (hoặc null)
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
