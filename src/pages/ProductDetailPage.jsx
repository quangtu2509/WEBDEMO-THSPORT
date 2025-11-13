// src/pages/ProductDetailPage.jsx
import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { allProductsData } from "../data/products.js"; // Import data mới
import { toast } from "react-toastify";
// Import các component con
import ProductGallery from "../components/ProductGallery";
import ProductCard from "../components/ProductCard"; // Dùng cho "Sản phẩm liên quan"

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  // (MỚI) State cho các lựa chọn của người dùng
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  // (MỚI) State cho tabs
  const [activeTab, setActiveTab] = useState("description");

  // Tìm sản phẩm (dùng .find() trên TẤT CẢ sản phẩm)
  const product = useMemo(() => {
    // Chúng ta phải "làm phẳng" (flatten) allProductsData để tìm
    const allProducts = Object.values(allProductsData).flatMap(
      (category) => category.products
    );
    // Xóa trùng lặp (nếu có)
    const uniqueProducts = [
      ...new Map(allProducts.map((p) => [p.id, p])).values(),
    ];
    return uniqueProducts.find((p) => p.id === id);
  }, [id]);

  // (MỚI) Lấy sản phẩm liên quan (ví dụ: 4 sản phẩm từ 'tat-ca')
  const relatedProducts = allProductsData["tat-ca"].products.slice(0, 4);

  // (MỚI) Xử lý bộ chọn số lượng
  const handleQuantityChange = (amount) => {
    setQuantity((prev) => Math.max(1, prev + amount)); // Không cho phép < 1
  };

  // (MỚI) Xử lý Thêm vào giỏ
  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Vui lòng chọn size!");
      return;
    }

    const cartItem = {
      ...product,
      id: `${product.id}_${selectedSize}`,
      name: `${product.name} (Size: ${selectedSize})`,
      selectedSize: selectedSize,
      imageUrl: product.galleryImages[0],
    };

    // (SỬA Ở ĐÂY)
    // Truyền state 'quantity' vào làm tham số thứ 2
    addToCart(cartItem, quantity);

    // (Cập nhật thông báo cho rõ ràng)
    toast.success(`Đã thêm ${quantity} x ${cartItem.name} vào giỏ!`);
  };

  // Xử lý nếu không tìm thấy sản phẩm
  if (!product) {
    return (
      <div className="container w-[90%] max-w-[1000px] mx-auto mt-10 py-20 text-center">
        <h1 className="text-3xl font-bold">404 - Không tìm thấy sản phẩm</h1>
        <Link
          to="/"
          className="text-lg text-primary hover:underline mt-4 block"
        >
          Quay về Trang chủ
        </Link>
      </div>
    );
  }

  // Nếu tìm thấy, render layout MỚI
  return (
    <div className="container w-[90%] max-w-[1200px] mx-auto mt-10 py-10">
      {/* === PHẦN CHÍNH: 2 CỘT === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* CỘT TRÁI: GALLERY ẢNH */}
        <div className="md:col-span-1">
          <ProductGallery images={product.galleryImages} />
        </div>

        {/* CỘT PHẢI: THÔNG TIN & LỰA CHỌN */}
        <div className="md:col-span-1">
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-red-600 mb-6">
            {product.price.toLocaleString("vi-VN")} ₫
          </p>

          {/* LỰA CHỌN SIZE */}
          <div className="mb-6">
            <label className="block font-bold mb-2">Kích thước:</label>
            <div className="flex flex-wrap gap-2">
              {product.availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`border rounded-md w-14 h-10 transition-all ${
                    selectedSize === size
                      ? "bg-primary text-white border-primary" // Nổi bật size đã chọn
                      : "bg-white text-gray-800 border-gray-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* LỰA CHỌN SỐ LƯỢNG */}
          <div className="mb-6">
            <label className="block font-bold mb-2">Số lượng:</label>
            <div className="flex items-center border border-gray-300 rounded-md max-w-[150px]">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="px-5 py-2 text-xl font-bold"
              >
                -
              </button>
              <input
                type="text"
                readOnly
                value={quantity}
                className="w-14 text-center font-bold outline-none"
              />
              <button
                onClick={() => handleQuantityChange(1)}
                className="px-5 py-2 text-xl font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* CÁC NÚT HÀNH ĐỘNG */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              className="w-full bg-primary text-white text-lg font-bold uppercase py-4 px-6 rounded-md transition-colors hover:bg-primary-dark"
            >
              Thêm vào giỏ hàng
            </button>
            <button className="w-full bg-dark-color text-white text-lg font-bold uppercase py-4 px-6 rounded-md transition-colors hover:bg-black">
              Mua ngay
            </button>
          </div>
        </div>
      </div>

      {/* === PHẦN DƯỚI: TABS & SẢN PHẨM LIÊN QUAN === */}
      <div className="mt-16">
        {/* Thanh TABS (Mô tả, Bảo hành...) */}
        <div className="border-b border-gray-300 mb-6">
          <nav className="flex gap-6">
            <button
              onClick={() => setActiveTab("description")}
              className={`text-lg font-bold uppercase pb-3 border-b-2 ${
                activeTab === "description"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-600"
              }`}
            >
              Mô tả sản phẩm
            </button>
            <button
              onClick={() => setActiveTab("warranty")}
              className={`text-lg font-bold uppercase pb-3 border-b-2 ${
                activeTab === "warranty"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-600"
              }`}
            >
              Chính sách bảo hành
            </button>
            {/* Thêm các tab khác ở đây */}
          </nav>
        </div>

        {/* Nội dung TABS */}
        <div className="content-tabs">
          {activeTab === "description" && (
            <div className="prose max-w-none">
              <p>{product.description}</p>
            </div>
          )}
          {activeTab === "warranty" && (
            <div className="prose max-w-none">
              <p>Nội dung chính sách bảo hành sẽ được cập nhật tại đây...</p>
            </div>
          )}
        </div>

        {/* SẢN PHẨM LIÊN QUAN */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-center mb-8 uppercase">
            Sản phẩm liên quan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
