// src/pages/ProductListPage.jsx
import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { allProductsData } from "../data/products.js";
import ProductSidebar from "../components/ProductSidebar";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination"; // Import component Phân trang

// Hàm trợ giúp để lọc giá (Không đổi)
function checkPriceInRange(price, range) {
  switch (range) {
    case "Dưới 1,000,000₫":
      return price < 1000000;
    case "1,000,000₫ - 2,000,000₫":
      return price >= 1000000 && price <= 2000000;
    case "2,000,000₫ - 3,000,000₫":
      return price >= 2000000 && price <= 3000000;
    case "3,000,000₫ - 4,000,000₫":
      return price >= 3000000 && price <= 4000000;
    case "Trên 4,000,000₫":
      return price > 4000000;
    default:
      return false;
  }
}

// Cài đặt số lượng sản phẩm mỗi trang (như bạn yêu cầu)
const PRODUCTS_PER_PAGE = 18;

export default function ProductListPage() {
  const { categoryId } = useParams();
  const [sortOrder, setSortOrder] = useState("Sản phẩm nổi bật");

  const [activeFilters, setActiveFilters] = useState({
    brands: [],
    prices: [],
  });

  // Thêm state cho trang hiện tại (Dành cho Phân trang)
  const [currentPage, setCurrentPage] = useState(1);

  // Hàm xử lý khi filter thay đổi
  const handleFilterChange = (filterType, value) => {
    setActiveFilters((prevFilters) => {
      const currentFilterValues = prevFilters[filterType];
      let newFilterValues;
      if (currentFilterValues.includes(value)) {
        newFilterValues = currentFilterValues.filter((item) => item !== value);
      } else {
        newFilterValues = [...currentFilterValues, value];
      }
      return {
        ...prevFilters,
        [filterType]: newFilterValues,
      };
    });
    // Reset về trang 1 khi lọc
    setCurrentPage(1);
  };

  const categoryData = allProductsData[categoryId] || allProductsData["tat-ca"];

  // Hook useMemo xử lý LỌC, SẮP XẾP, và PHÂN TRANG
  const { paginatedProducts, totalPages } = useMemo(() => {
    // --- BƯỚC A: LỌC (FILTER) ---
    let filteredProducts = [...categoryData.products];

    if (activeFilters.brands.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        activeFilters.brands.includes(product.brand)
      );
    }
    if (activeFilters.prices.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        activeFilters.prices.some((range) =>
          checkPriceInRange(product.price, range)
        )
      );
    }

    // --- BƯỚC B: SẮP XẾP (SORT) ---
    let sortedProducts = [...filteredProducts];
    switch (sortOrder) {
      case "Giá: Tăng dần":
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case "Giá: Giảm dần":
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case "Tên: A-Z":
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "Tên: Z-A":
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "Sản phẩm nổi bật":
      default:
        break;
    }

    // --- BƯỚC C: PHÂN TRANG (PAGINATE) ---
    // Tính tổng số trang dựa trên danh sách ĐÃ LỌC
    const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);

    // Tính toán vị trí "cắt" (slice)
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;

    // Lấy sản phẩm chỉ cho trang hiện tại
    const paginatedProducts = sortedProducts.slice(startIndex, endIndex);

    // Trả về cả hai giá trị
    return { paginatedProducts, totalPages };
  }, [categoryData.products, sortOrder, activeFilters, currentPage]); // Thêm currentPage

  // (Code 404 không đổi)
  if (!categoryData) {
    return (
      <div className="container w-[90%] max-w-[1000px] mx-auto mt-10 py-20 text-center">
        <h1 className="text-3xl font-bold">404 - Không tìm thấy danh mục</h1>
        <Link
          to="/"
          className="text-lg text-primary hover:underline mt-4 block"
        >
          Quay về Trang chủ
        </Link>
      </div>
    );
  }

  // (Phần render đã cập nhật)
  return (
    <div className="container w-[90%] max-w-[1400px] mx-auto mt-10 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        {categoryData.pageTitle}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Cột Trái (Sidebar) */}
        <div className="lg:col-span-1">
          <ProductSidebar
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
          />
        </div>

        {/* Cột Phải (Nội dung chính) */}
        <div className="lg:col-span-3">
          <ProductGrid
            products={paginatedProducts} // <-- Truyền sản phẩm đã phân trang
            sortOrder={sortOrder}
            setSortOrder={(value) => {
              setSortOrder(value);
              setCurrentPage(1); // Reset về trang 1 khi sắp xếp
            }}
          />

          {/* Thêm component Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
      </div>
    </div>
  );
}
