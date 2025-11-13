// src/pages/AccountPage.jsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom"; // Import useNavigate để điều hướng

// (Component con cho nội dung Tab)
function ProfileTab({ user }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Thông tin tài khoản</h2>
      <div className="space-y-3">
        <p>
          <strong>Họ và tên:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>
    </div>
  );
}

// (Component con cho nội dung Tab "giả")
function OrdersTab() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Lịch sử đơn hàng</h2>
      <p>Bạn chưa có đơn hàng nào.</p>
      {/* Sau này, bạn sẽ gọi API ở đây để lấy danh sách đơn hàng thật
        và lặp (map) qua chúng để hiển thị.
      */}
    </div>
  );
}

// Component chính
export default function AccountPage() {
  const { currentUser, logout } = useAuth(); // Lấy người dùng và hàm logout
  const navigate = useNavigate();

  // State để quản lý xem đang ở tab nào
  const [activeTab, setActiveTab] = useState("profile"); // Mặc định là 'profile'

  // (MỚI) LOGIC BẢO VỆ LỘ TRÌNH (PRIVATE ROUTE)
  useEffect(() => {
    // Nếu không có người dùng (chưa đăng nhập)
    if (!currentUser) {
      // "Ném" họ về trang đăng nhập
      navigate("/dang-nhap");
    }
  }, [currentUser, navigate]); // Chạy lại khi currentUser hoặc navigate thay đổi

  // Hàm xử lý đăng xuất
  const handleLogout = () => {
    logout();
    navigate("/"); // Chuyển về trang chủ sau khi đăng xuất
  };

  // Nếu chưa đăng nhập (hoặc đang chuyển hướng), không hiển thị gì cả
  if (!currentUser) {
    return null; // (Hoặc một màn hình loading)
  }

  // Nếu đã đăng nhập, hiển thị layout 2 cột
  return (
    <div className="container w-[90%] max-w-[1000px] mx-auto mt-10 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Tài Khoản Của Bạn</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* CỘT TRÁI: MENU ĐIỀU HƯỚNG */}
        <div className="md:col-span-1">
          <div className="flex flex-col gap-2 bg-white p-4 rounded-lg shadow-md">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full text-left p-3 rounded-md font-bold ${
                activeTab === "profile"
                  ? "bg-primary text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              Thông tin tài khoản
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full text-left p-3 rounded-md font-bold ${
                activeTab === "orders"
                  ? "bg-primary text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              Lịch sử đơn hàng
            </button>
            <button
              onClick={handleLogout}
              className="w-full text-left p-3 rounded-md font-bold text-red-500 hover:bg-gray-100"
            >
              Đăng xuất
            </button>
          </div>
        </div>

        {/* CỘT PHẢI: NỘI DUNG TAB */}
        <div className="md:col-span-3 bg-white p-8 rounded-lg shadow-md">
          {activeTab === "profile" && <ProfileTab user={currentUser} />}
          {activeTab === "orders" && <OrdersTab />}
        </div>
      </div>
    </div>
  );
}
