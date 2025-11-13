// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth(); // Lấy hàm 'login' từ Context
  const navigate = useNavigate(); // Dùng để chuyển trang

  const handleSubmit = (e) => {
    e.preventDefault();

    // Gọi hàm login "giả"
    const success = login(email, password);

    if (success) {
      // Đăng nhập thành công, quay về trang chủ
      navigate("/");
    } else {
      toast.error("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div className="container w-[90%] max-w-[500px] mx-auto mt-10 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Đăng Nhập</h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 bg-white p-8 rounded-lg shadow-md"
      >
        <div>
          <label htmlFor="email" className="block text-sm font-bold mb-1">
            Email *
          </label>
          <input
            type="email"
            id="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md"
            placeholder="user@test.com"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-bold mb-1">
            Mật khẩu *
          </label>
          <input
            type="password"
            id="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md"
            placeholder="123"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-white text-lg font-bold uppercase py-3 px-6 rounded-md transition-colors hover:bg-primary-dark mt-4"
        >
          Đăng nhập
        </button>

        <p className="text-center mt-2 text-sm">
          Chưa có tài khoản?{" "}
          <Link
            to="/dang-ky"
            className="text-primary hover:underline font-bold"
          >
            Đăng ký ngay
          </Link>
        </p>
      </form>
    </div>
  );
}
