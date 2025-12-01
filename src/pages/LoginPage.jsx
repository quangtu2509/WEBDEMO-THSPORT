// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const success = await login(email, password);

    if (success) {
      toast.success("Đăng nhập thành công!");
      navigate("/");
    } else {
      toast.error("Sai email hoặc mật khẩu!");
    }
    
    setIsLoading(false);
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
          disabled={isLoading}
          className="w-full bg-primary text-white text-lg font-bold uppercase py-3 px-6 rounded-md transition-colors hover:bg-primary-dark mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Đang xử lý..." : "Đăng nhập"}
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
