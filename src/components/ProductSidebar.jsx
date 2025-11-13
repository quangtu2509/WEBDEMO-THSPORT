import React from "react";
import { Link } from "react-router-dom";

// Component con nội bộ để tái sử dụng
function FilterGroup({ title, children }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold uppercase border-b border-gray-300 pb-2 mb-4">
        {title}
      </h3>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

// 1. (MỚI) Nhận props: 'activeFilters' và 'onFilterChange' từ ProductListPage
export default function ProductSidebar({ activeFilters, onFilterChange }) {
  // 2. (MỚI) Định nghĩa các lựa chọn filter ở một chỗ
  const brands = ["ADIDAS", "NIKE", "PUMA"];

  // Tương tự, định nghĩa các khoảng giá
  const priceRanges = [
    "Dưới 1,000,000₫",
    "1,000,000₫ - 2,000,000₫",
    "2,000,000₫ - 3,000,000₫",
    "3,000,000₫ - 4,000,000₫",
    "Trên 4,000,000₫",
  ];

  return (
    <aside className="w-full">
      {/* 1. Danh mục sản phẩm (Phần này là điều hướng, không phải filter) */}
      <FilterGroup title="Danh mục sản phẩm">
        <Link to="/danh-muc/tat-ca" className="text-sm hover:text-primary">
          TẤT CẢ SẢN PHẨM
        </Link>
        <Link
          to="/danh-muc/giay-co-tu-nhien"
          className="text-sm hover:text-primary"
        >
          GIÀY CỎ TỰ NHIÊN
        </Link>
        <Link
          to="/danh-muc/giay-co-nhan-tao"
          className="text-sm hover:text-primary"
        >
          GIÀY CỎ NHÂN TẠO
        </Link>
        <Link to="/danh-muc/giay-futsal" className="text-sm hover:text-primary">
          GIÀY FUTSAL
        </Link>
        {/* (Các link danh mục khác) */}
      </FilterGroup>

      {/* 2. Lọc theo giá (ĐÃ CẬP NHẬT) */}
      <FilterGroup title="Giá">
        {/* Dùng .map() để tự động tạo các checkbox giá */}
        {priceRanges.map((range) => (
          <label key={range} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="rounded"
              // 'checked' được kiểm soát bởi state của component cha
              checked={activeFilters.prices.includes(range)}
              // 'onChange' gọi hàm của cha để cập nhật state
              onChange={() => onFilterChange("prices", range)}
            />
            {range}
          </label>
        ))}
      </FilterGroup>

      {/* 3. Lọc theo thương hiệu (ĐÃ CẬP NHẬT) */}
      <FilterGroup title="Thương hiệu">
        {/* Dùng .map() để tự động tạo các checkbox thương hiệu */}
        {brands.map((brand) => (
          <label key={brand} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="rounded"
              // 'checked' được kiểm soát bởi state của component cha
              checked={activeFilters.brands.includes(brand)}
              // 'onChange' gọi hàm của cha để cập nhật state
              onChange={() => onFilterChange("brands", brand)}
            />
            {brand}
          </label>
        ))}
      </FilterGroup>
    </aside>
  );
}
