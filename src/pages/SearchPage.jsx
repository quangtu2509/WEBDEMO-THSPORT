// src/pages/SearchPage.jsx
import React, { useMemo, useState } from "react"; // 1. Import useState
import { useSearchParams } from "react-router-dom";
import { allProductsData } from "../data/products.js";
import ProductCard from "../components/ProductCard"; // 2. Import ProductCard
import Pagination from "../components/Pagination"; // 3. Import Pagination

// 4. (MỚI) Cài đặt số lượng sản phẩm trên mỗi trang
const PRODUCTS_PER_PAGE = 32; // (Bạn có thể đổi số này)

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  // 5. (MỚI) Thêm state cho trang hiện tại
  const [currentPage, setCurrentPage] = useState(1);

  // 6. (CẬP NHẬT) logic useMemo để lọc VÀ phân trang
  const { paginatedResults, totalPages, totalResults } = useMemo(() => {
    if (!query) {
      return { paginatedResults: [], totalPages: 0, totalResults: 0 };
    }

    // Gộp tất cả sản phẩm
    const allProducts = Object.values(allProductsData).flatMap(
      (category) => category.products
    );
    const uniqueProducts = [
      ...new Map(allProducts.map((p) => [p.id, p])).values(),
    ];

    // Lọc (Filtering)
    const searchResults = uniqueProducts.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );

    const totalResults = searchResults.length;

    // Phân trang (Pagination)
    const totalPages = Math.ceil(totalResults / PRODUCTS_PER_PAGE);
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    const paginatedResults = searchResults.slice(startIndex, endIndex);

    return { paginatedResults, totalPages, totalResults };
  }, [query, currentPage]); // Chạy lại khi query hoặc trang thay đổi

  // (MỚI) Xử lý khi đổi trang
  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Cuộn lên đầu trang
    window.scrollTo(0, 0);
  };

  return (
    <div className="container w-[90%] max-w-[1200px] mx-auto mt-10 py-10">
      <h1 className="text-3xl font-bold text-center mb-4">
        Kết quả tìm kiếm cho: "{query}"
      </h1>
      <p className="text-center text-gray-600 mb-8">
        Tìm thấy {totalResults} sản phẩm.
      </p>

      {/* 7. Hiển thị kết quả */}
      {totalResults > 0 ? (
        <>
          {/* Tái sử dụng lưới (grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedResults.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* 8. (MỚI) Thêm component Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <p className="text-center text-xl">
          Không tìm thấy sản phẩm nào phù hợp.
        </p>
      )}
    </div>
  );
}
