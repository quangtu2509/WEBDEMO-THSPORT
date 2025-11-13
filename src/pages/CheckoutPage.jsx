// src/pages/CheckoutPage.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

// Component con nội bộ cho 1 hàng sản phẩm tóm tắt
function OrderSummaryItem({ item }) {
  return (
    <div className="flex justify-between items-center py-3 border-b">
      <div className="flex items-center gap-3">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-14 h-14 object-cover rounded-md border"
        />
        <div>
          <p className="font-bold text-sm max-w-[200px] truncate">
            {item.name}
          </p>
          <p className="text-xs text-gray-500">Số lượng: {item.quantity}</p>
        </div>
      </div>
      <p className="font-bold text-sm">
        {(item.price * item.quantity).toLocaleString("vi-VN")} ₫
      </p>
    </div>
  );
}

// Component chính
export default function CheckoutPage() {
  const { cartItems, totalPrice, cartCount, clearCart } = useCart();
  const navigate = useNavigate();

  // (MỚI) State để quản lý phương thức thanh toán
  const [paymentMethod, setPaymentMethod] = useState("cod"); // Mặc định là COD

  // Hàm xử lý khi người dùng nhấn "Hoàn tất đơn hàng"
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // (Trong dự án thật, bạn sẽ lấy data từ form và gửi lên API ở đây)

    // 1. Xóa giỏ hàng
    clearCart();
    // 2. Chuyển người dùng đến trang "Cảm ơn"
    navigate("/dat-hang-thanh-cong");
  };

  // Nếu giỏ hàng rỗng, không cho thanh toán
  if (cartCount === 0) {
    return (
      <div className="container w-[90%] max-w-[1000px] mx-auto mt-10 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Giỏ hàng của bạn đang trống</h1>
        <Link to="/" className="text-lg text-primary hover:underline">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  // Layout 2 cột (Giống ảnh 1)
  return (
    <div className="bg-gray-100 py-10">
      <div className="container w-[90%] max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* === CỘT TRÁI (FORM) === */}
        <form
          onSubmit={handlePlaceOrder}
          className="md:col-span-3 flex flex-col gap-6"
        >
          <h1 className="text-2xl font-bold">Thông tin giao hàng</h1>

          {/* Form thông tin */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Họ và tên"
                required
                className="col-span-2 p-3 border rounded-md"
              />
              <input
                type="email"
                placeholder="Email"
                required
                className="col-span-1 p-3 border rounded-md"
              />
              <input
                type="tel"
                placeholder="Số điện thoại"
                required
                className="col-span-1 p-3 border rounded-md"
              />
              <input
                type="text"
                placeholder="Địa chỉ"
                required
                className="col-span-2 p-3 border rounded-md"
              />
              {/* (Bạn có thể thêm các dropdown Tỉnh/Huyện/Xã ở đây) */}
            </div>
          </div>

          {/* (MỚI) Form phương thức thanh toán (Giống ảnh 2) */}
          <h2 className="text-2xl font-bold">Phương thức thanh toán</h2>
          <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col gap-4">
            {/* Lựa chọn 1: Chuyển khoản (Hiển thị QR) */}
            <div
              onClick={() => setPaymentMethod("bank")}
              className={`border p-4 rounded-md cursor-pointer ${
                paymentMethod === "bank" ? "border-primary" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={() => setPaymentMethod("bank")}
                  className="w-5 h-5"
                />
                <img
                  src="https://theme.hstatic.net/1000061481/1001035882/14/payment_method_vnpay_logo.png?v=2391"
                  alt="Chuyển khoản"
                  className="h-8"
                />
                <span className="font-bold">Chuyển khoản ngân hàng</span>
              </div>

              {/* (MỚI) KHỐI ẨN/HIỆN MÃ QR */}
              {paymentMethod === "bank" && (
                <div className="mt-4 p-4 bg-gray-50 rounded-md text-center">
                  <p className="font-bold">Quét mã QR để thanh toán</p>
                  <img
                    src="https://img.vietqr.io/image/970432-000123456789-print.png?amount=100000" // Thay bằng link QR của bạn
                    alt="Mã QR Chuyển khoản"
                    className="w-48 h-48 mx-auto my-2"
                  />
                  <p className="text-sm">
                    Nội dung: THANH TOAN DON HANG [Mã đơn hàng]
                  </p>
                  <p className="text-sm font-bold">
                    STK: 000123456789 - NGUYEN VAN A
                  </p>
                </div>
              )}
            </div>

            {/* Lựa chọn 2: COD */}
            <div
              onClick={() => setPaymentMethod("cod")}
              className={`border p-4 rounded-md cursor-pointer ${
                paymentMethod === "cod" ? "border-primary" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  className="w-5 h-5"
                />
                <img
                  src="https://theme.hstatic.net/1000061481/1001035882/14/payment_method_cod_logo.png?v=2391"
                  alt="COD"
                  className="h-8"
                />
                <span className="font-bold">Thanh Toán Tại Nhà (COD)</span>
              </div>
              {paymentMethod === "cod" && (
                <p className="text-sm text-gray-600 mt-2 pl-8">
                  Bạn sẽ thanh toán bằng tiền mặt khi nhận hàng.
                </p>
              )}
            </div>
          </div>

          {/* Nút Hoàn tất */}
          <div className="flex justify-between items-center mt-4">
            <Link
              to="/gio-hang"
              className="text-sm text-primary hover:underline"
            >
              Giỏ hàng
            </Link>
            <button
              type="submit"
              className="bg-primary text-white text-lg font-bold uppercase py-4 px-6 rounded-md transition-colors hover:bg-primary-dark"
            >
              Hoàn tất đơn hàng
            </button>
          </div>
        </form>

        {/* === CỘT PHẢI (TÓM TẮT ĐƠN HÀNG) === */}
        <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-sm h-fit">
          <h2 className="text-xl font-bold mb-4 border-b pb-4">
            Đơn hàng ({cartCount} sản phẩm)
          </h2>

          {/* Danh sách sản phẩm tóm tắt */}
          <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto">
            {cartItems.map((item) => (
              <OrderSummaryItem key={item.id} item={item} />
            ))}
          </div>

          {/* Mã giảm giá */}
          <div className="flex gap-2 mt-4 py-4 border-t border-b">
            <input
              type="text"
              placeholder="Mã giảm giá"
              className="flex-grow p-3 border rounded-md"
            />
            <button className="bg-gray-300 text-gray-700 font-bold px-4 rounded-md">
              Sử dụng
            </button>
          </div>

          {/* Tổng tiền */}
          <div className="py-4 border-b">
            <div className="flex justify-between text-gray-700">
              <span>Tạm tính:</span>
              <span>{totalPrice.toLocaleString("vi-VN")} ₫</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Phí vận chuyển:</span>
              <span>—</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-xl pt-4 mt-4">
            <span>Tổng cộng:</span>
            <span className="text-2xl">
              {totalPrice.toLocaleString("vi-VN")} ₫
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
