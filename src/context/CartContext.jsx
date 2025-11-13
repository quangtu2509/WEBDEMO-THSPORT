// src/context/CartContext.jsx
// 1. (CẬP NHẬT) Import thêm 'useEffect'
import React, { createContext, useState, useContext, useEffect } from "react";

// 1. Tạo Context (Giữ nguyên comment)
const CartContext = createContext();

// 2. Tạo Provider (Component "Nhà cung cấp" dịch vụ) (Giữ nguyên comment)
export function CartProvider({ children }) {
  // 2a. (MỚI) Thử tải giỏ hàng từ localStorage khi bắt đầu
  const [cartItems, setCartItems] = useState(() => {
    try {
      const localData = localStorage.getItem("cart");
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Lỗi khi tải giỏ hàng:", error);
      return [];
    }
  });

  // 2b. (MỚI) Lưu vào localStorage mỗi khi giỏ hàng thay đổi
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Hàm để thêm sản phẩm vào giỏ
  // 3. (SỬA LỖI SỐ LƯỢNG) Thêm 'quantityToAdd'
  const addToCart = (product, quantityToAdd = 1) => {
    setCartItems((prevItems) => {
      // Kiểm tra xem sản phẩm đã có trong giỏ chưa
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        // Nếu có, tăng số lượng
        return prevItems.map((item) =>
          item.id === product.id
            ? // 4. (SỬA LỖI SỐ LƯỢNG) Thay '+ 1' bằng '+ quantityToAdd'
              { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      } else {
        // Nếu chưa, thêm vào với số lượng là 1
        // 5. (SỬA LỖI SỐ LƯỢNG) Thay '1' bằng 'quantityToAdd'
        return [...prevItems, { ...product, quantity: quantityToAdd }];
      }
    });
  };

  // 6. (MỚI) Thêm các hàm mà bạn đang thiếu
  // (Chúng ta sẽ thay thế các comment cũ "// const...")

  // Hàm cập nhật số lượng
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      // Nếu số lượng nhỏ hơn 1, xóa luôn
      removeFromCart(productId);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // Hàm xóa sản phẩm
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // Hàm xóa sạch giỏ hàng (dùng cho thanh toán)
  const clearCart = () => {
    setCartItems([]);
  };

  // 3. Tính toán tổng số lượng (để hiển thị trên Header) (Giữ nguyên comment)
  // Dùng .reduce() để cộng dồn 'quantity' của TẤT CẢ item trong giỏ
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // 4. (MỚI) Tính tổng tiền
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // 4. "Giá trị" (value) mà chúng ta muốn cung cấp cho toàn bộ ứng dụng (Giữ nguyên comment)
  // 5. (CẬP NHẬT) Cung cấp TẤT CẢ các hàm và giá trị mới
  const value = {
    cartItems,
    cartCount,
    totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// 5. Tạo một "Custom Hook" (lối tắt) (Giữ nguyên comment)
// Giúp các component khác dùng Context dễ dàng hơn
export const useCart = () => {
  return useContext(CartContext);
};
