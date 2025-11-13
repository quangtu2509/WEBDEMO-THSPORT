import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { cartCount } = useCart();
  const { currentUser, logout } = useAuth();
  // 3. (MỚI) Thêm state cho thanh tìm kiếm
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate(); // 4. (MỚI) Hook để chuyển trang
  const handleSearchSubmit = (e) => {
    e.preventDefault(); // Ngăn trang tải lại
    if (searchQuery.trim()) {
      // Nếu có gõ gì đó
      // Chuyển người dùng đến trang tìm kiếm với query
      navigate(`/tim-kiem?q=${searchQuery}`);
      setSearchQuery(""); // Xóa ô tìm kiếm sau khi submit
    }
  };
  return (
    <header>
      <div className="bg-[#f8f9fa] py-2 text-xs text-center border-b border-b-[#e7e7e7]">
        {/* Dịch: .container */}
        <div className="w-[90%] max-w-[1400px] mx-auto">
          HỆ THỐNG BÁN GIÀY CHÍNH HÃNG HƠN 12 NĂM HÌNH THÀNH VÀ PHÁT TRIỂN
        </div>
      </div>

      {/* ===== MAIN HEADER ===== */}
      <div className="bg-dark-color py-[15px] text-white">
        <div className="w-[90%] max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <Link to="/" className="text-[28px] font-bold uppercase">
            TH<span className="text-logo-yellow">SPORT</span>
          </Link>
          {/* 6. (CẬP NHẬT) Bọc thanh tìm kiếm bằng <form> */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-grow mx-10 relative hidden lg:block w-full md:w-auto"
          >
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="w-full p-2.5 rounded border-none text-sm text-black"
              value={searchQuery} // 7. Kết nối với state
              onChange={(e) => setSearchQuery(e.target.value)} // 8. Cập nhật state
            />
            <button
              type="submit" // 9. Đổi thành type="submit"
              className="absolute right-0 top-0 h-full w-10 border-none bg-[#ddd] cursor-pointer rounded-r"
            >
              <i className="fa fa-search" />
            </button>
          </form>
          {/* ===== USER ACTIONS ===== */}
          <div className="flex items-center">
            {/* (MỚI) Hiển thị khác nhau dựa trên trạng thái đăng nhập */}
            {currentUser ? (
              // --- NẾU ĐÃ ĐĂNG NHẬP ---
              <div className="action-item relative group cursor-pointer text-center ml-5">
                <i className="fa fa-user-check text-2xl text-logo-yellow" />
                <div className="text-xs truncate max-w-[100px]">
                  {currentUser.name}
                </div>
                {/* Dropdown ĐÃ ĐĂNG NHẬP */}
                <div className="user-dropdown hidden group-hover:block absolute top-full right-0 bg-[#222] min-w-[200px] shadow-lg z-[1000] text-left">
                  <ul>
                    <li>
                      <Link
                        to="/tai-khoan"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Tài khoản của tôi
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/gio-hang"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Giỏ hàng
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/thanh-toan"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Thanh toán
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/tra-cuu-don-hang"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Tra cứu đơn hàng
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={logout}
                        className="w-full text-left py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Đăng xuất
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              // --- NẾU CHƯA ĐĂNG NHẬP ---
              <div className="action-item relative group cursor-pointer text-center ml-5">
                <i className="fa fa-user text-2xl" />
                <div className="text-xs">Tài khoản</div>
                {/* Dropdown CHƯA ĐĂNG NHẬP */}
                <div className="user-dropdown hidden group-hover:block absolute top-full right-0 bg-[#222] min-w-[200px] shadow-lg z-[1000] text-left">
                  <ul>
                    <li>
                      <Link
                        to="/dang-ky"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Đăng ký
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/dang-nhap"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Đăng nhập
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/gio-hang"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Giỏ hàng
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/thanh-toan"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Thanh toán
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/tra-cuu-don-hang"
                        className="block py-3 px-4 text-white text-sm border-b border-b-[#444] transition-colors hover:bg-[#555] last:border-b-0"
                      >
                        Tra cứu đơn hàng
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            <Link
              to="/gio-hang" // 1. Thêm "to" để chỉ định đường dẫn
              className="action-item relative cursor-pointer text-center ml-5" // 2. Giữ nguyên className
            >
              <i className="fa fa-shopping-cart text-2xl" />
              <span className="cart-count absolute -top-1 -right-2.5 bg-primary text-white rounded-full w-5 h-5 text-xs flex justify-center items-center font-bold">
                {cartCount}
              </span>
              <div className="text-xs">Giỏ hàng</div>
            </Link>
          </div>
        </div>
      </div>

      {/* ===== NAVIGATION ===== */}
      <nav className="main-nav bg-[#333] text-white hidden lg:block">
        <div className="w-[90%] max-w-[1400px] mx-auto flex justify-start items-center">
          <ul className="nav-links flex">
            {/* Menu Item: Trang chủ */}
            <li className="relative group">
              <Link
                to="/"
                className="py-4 px-5 block uppercase font-bold text-sm transition-colors hover:bg-[#555]"
              >
                Trang chủ
              </Link>
            </li>

            {/* Menu Item: Giày bóng đá (Dropdown nhiều cột) */}
            <li className="relative group">
              <a
                href="#"
                className="py-4 px-5 block uppercase font-bold text-sm transition-colors hover:bg-[#555]"
              >
                Giày bóng đá <i className="fa fa-caret-down" />
              </a>
              <div className="dropdown-single-column hidden group-hover:block absolute top-full left-0 bg-[#333] text-white p-2.5 w-[280px] z-[1000]">
                <div className="dropdown-column w-full">
                  <ul>
                    <li>
                      <Link
                        to="/danh-muc/tat-ca"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        TẤT CẢ SẢN PHẨM
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/danh-muc/tat-ca"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        HÀNG MỚI VỀ
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/danh-muc/giay-co-tu-nhien"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        GIÀY CỎ TỰ NHIÊN
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/danh-muc/giay-co-nhan-tao"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        GIÀY CỎ NHÂN TẠO
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/danh-muc/giay-futsal"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        GIÀY FUTSAL
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/danh-muc/giay-da-bong-gia-re"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        GIÀY ĐÁ BÓNG GIÁ RẺ
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/danh-muc/giay-da-bong-tre-em"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        GIÀY ĐÁ BÓNG TRẺ EM
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/danh-muc/phien-ban-gioi-han"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        PHIÊN BẢN GIỚI HẠN
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
            {/*THUONG HIEU*/}
            <li className="relative group">
              <a
                href="#"
                className="py-4 px-5 block uppercase font-bold text-sm transition-colors hover:bg-[#555]"
              >
                Thương hiệu <i className="fa fa-caret-down" />
              </a>
              <div className="dropdown-single-column hidden group-hover:block absolute top-full left-0 bg-[#333] text-white p-2.5 w-[280px] z-[1000]">
                <div className="dropdown-column w-full">
                  <ul>
                    {/* Item: NIKE */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH NIKE
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Nike Mercurial
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Nike Phantom
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Nike Tiempo
                          </a>
                        </li>
                      </ul>
                    </li>
                    {/* Item: ADIDAS */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH ADIDAS
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Adidas F50
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Adidas X
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Adidas Predator
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Adidas Copa
                          </a>
                        </li>
                      </ul>
                    </li>

                    {/* Item: PUMA */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH PUMA
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Puma Future
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Puma King
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Puma Ultra
                          </a>
                        </li>
                      </ul>
                    </li>

                    {/* Item: MIZUNO */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH MIZUNO
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Mizuno Alpha
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Mizuno Monarcida
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Mizuno Morelia
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Mizuno Rebula
                          </a>
                        </li>
                      </ul>
                    </li>

                    {/* Item: ASICS */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH ASICS
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Asics Calcetto
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Asics Destaque
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Asics Toque
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Asics Ultrezza
                          </a>
                        </li>
                      </ul>
                    </li>

                    {/* Item: NMS */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH NMS
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            NMS Attack
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            NMS Capitan
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            NMS Maestri
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            NMS Spider
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            NMS Victory
                          </a>
                        </li>
                      </ul>
                    </li>

                    {/* Item: KAMITO */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH KAMITO
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            TA11
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            QH19
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            Velocidad
                          </a>
                        </li>
                      </ul>
                    </li>

                    {/* Item: ZOCKER */}
                    <li className="relative group/submenu">
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555] after:content-['>'] after:font-bold"
                      >
                        GIÀY ĐÁ BANH ZOCKER
                      </a>
                      <ul className="submenu hidden group-hover/submenu:block absolute left-full top-0 bg-[#333] min-w-[220px] p-2.5 shadow-lg rounded -mt-2.5">
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            ZOCKER Inspire
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="block py-2.5 px-3 font-normal normal-case hover:bg-[#555] after:content-['']"
                          >
                            ZOCKER Space
                          </a>
                        </li>
                      </ul>
                    </li>

                    {/* Item: JOMA */}
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        GIÀY ĐÁ BANH JOMA
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
            {/* ===== KẾT THÚC PHẦN "THƯƠNG HIỆU" ===== */}
            {/* Menu Item: Phụ kiện */}
            <li className="relative group">
              <a
                href="#"
                className="py-4 px-5 block uppercase font-bold text-sm transition-colors hover:bg-[#555]"
              >
                Phụ kiện <i className="fa fa-caret-down" />
              </a>
              <div className="dropdown-single-column hidden group-hover:block absolute top-full left-0 bg-[#333] text-white p-2.5 w-[280px] z-[1000]">
                <div className="dropdown-column w-full">
                  <ul>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        QUẢ BÓNG ĐÁ
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        BỌC ỐNG ĐỒNG
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        GĂNG TAY THỦ MÔN
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        VỚ BÓNG ĐÁ
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        ÁO BÓNG ĐÁ CHÍNH HÃNG
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        PHỤ KIỆN RA SÂN
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        BALO TÚI XÁCH
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        BỘ QUẦN ÁO BÓNG ĐÁ
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        DÉP CHÍNH HÃNG
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Menu Item: Dịch vụ */}
            <li className="relative group">
              <a
                href="#"
                className="py-4 px-5 block uppercase font-bold text-sm transition-colors hover:bg-[#555]"
              >
                Dịch vụ <i className="fa fa-caret-down" />
              </a>
              {/* Tăng width cho vừa chữ */}
              <div className="dropdown-single-column hidden group-hover:block absolute top-full left-0 bg-[#333] text-white p-2.5 w-[350px] z-[1000]">
                <div className="dropdown-column w-full">
                  <ul>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        SỬA CHỮA GIÀY BÓNG ĐÁ CHÍNH HÃNG
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Menu Item: Hướng dẫn */}
            <li className="relative group">
              <a
                href="#"
                className="py-4 px-5 block uppercase font-bold text-sm transition-colors hover:bg-[#555]"
              >
                Hướng dẫn <i className="fa fa-caret-down" />
              </a>
              {/* Tăng width cho vừa chữ */}
              <div className="dropdown-single-column hidden group-hover:block absolute top-full left-0 bg-[#333] text-white p-2.5 w-[350px] z-[1000]">
                <div className="dropdown-column w-full">
                  <ul>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        CÁCH CHỌN SIZE
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        HƯỚNG DẪN MUA HÀNG
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        CHÍNH SÁCH THANH TOÁN
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        CHÍNH SÁCH VẬN CHUYỂN VÀ GIAO NHẬN
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        CHÍNH SÁCH KIỂM HÀNG
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        CHÍNH SÁCH BẢO HÀNH
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        CHÍNH SÁCH BẢO MẬT THÔNG TIN
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        QUY ĐỊNH ĐỔI HÀNG
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#5Shopifylas]"
                      >
                        ĐẶT HÀNG ONLINE
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex justify-between items-center py-2.5 px-3 font-bold text-[#f0f0f0] transition-colors hover:bg-[#555]"
                      >
                        CHƯƠNG TRÌNH KHUYẾN MÃI
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
