import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import SocialIcons from "./components/SocialIcons";
import HomePage from "./pages/HomePage";
import ProductListPage from "./pages/ProductListPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import OrderLookupPage from "./pages/OrderLookupPage";
import AccountPage from "./pages/AccountPage";
import SearchPage from "./pages/SearchPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* <Route path="/giay-co-nhan-tao" element={<ProductListPage />} /> */}
          <Route path="/danh-muc/:categoryId" element={<ProductListPage />} />
          {/* <Route path="/san-pham/:id" element={<ProductDetailPage />} /> */}
          <Route path="/san-pham/:id" element={<ProductDetailPage />} />
          {/* <Route path="/gio-hang" element={<CartPage />} /> */}
          <Route path="/gio-hang" element={<CartPage />} />
          <Route path="/thanh-toan" element={<CheckoutPage />} />
          <Route
            path="/dat-hang-thanh-cong"
            element={<OrderConfirmationPage />}
          />
          <Route path="/dang-ky" element={<RegisterPage />} />
          <Route path="/dang-nhap" element={<LoginPage />} />
          {/*THÊM LỘ TRÌNH MỚI CHO TRA CỨU */}
          <Route path="/tra-cuu-don-hang" element={<OrderLookupPage />} />
          {/*THÊM LỘ TRÌNH MỚI CHO TÀI KHOẢN */}
          <Route path="/tai-khoan" element={<AccountPage />} />
          {/*THÊM LỘ TRÌNH MỚI CHO TÌM KIẾM */}
          <Route path="/tim-kiem" element={<SearchPage />} />
        </Routes>
      </main>

      {/* Footer và SocialIcons luôn hiển thị */}
      <Footer />
      <SocialIcons />
    </>
  );
}

export default App;
