import React from "react";
import Slider from "../components/Slider";
import Section from "../components/Section";
import CategoryCard from "../components/CategoryCard";
import BrandCard from "../components/BrandCard";
import PositionCard from "../components/PositionCard";
import { Link } from "react-router-dom";

const categories = [
  {
    size: "large",
    img: "https://theme.hstatic.net/1000061481/1001035882/14/index_banner_1.jpg?v=2391",
    title: "GIÀY CỎ NHÂN TẠO (SÂN CỎ TF)",
    desc: "Hơn 1000+ mẫu giày cho sân cỏ nhân tạo",
    linkUrl: "/danh-muc/giay-co-nhan-tao",
  },
  {
    size: "large",
    img: "https://theme.hstatic.net/1000061481/1001035882/14/index_banner_2.jpg?v=2391",
    title: "GIÀY CỎ TỰ NHIÊN (SÂN FG, AG, SG)",
    desc: "Giày cho sân chuyên nghiệp",
    linkUrl: "/danh-muc/giay-co-tu-nhien",
  },
  {
    size: "large",
    img: "https://theme.hstatic.net/1000061481/1001035882/14/index_banner_3.jpg?v=2391",
    title: "GIÀY FUTSAL (SÂN IC)",
    desc: "Đa dạng mẫu mã cho sân trong nhà",
    linkUrl: "/danh-muc/giay-futsal",
  },
  {
    size: "large",
    img: "https://theme.hstatic.net/1000061481/1001035882/14/index_banner_4.jpg?v=2391",
    title: "GIÀY ĐÁ BÓNG THƯƠNG HIỆU VIỆT",
    desc: "Chất lượng cao, giá hợp lý",
    linkUrl: "/danh-muc/giay-da-bong-gia-re",
  },
];

const brands = [
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_1.jpg?v=2391",
    alt: "Nike",
    linkUrl: "/danh-muc/giay-da-banh-nike",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_2.jpg?v=2391",
    alt: "Adidas",
    linkUrl: "/danh-muc/giay-da-banh-ADIDAS",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_3.jpg?v=2391",
    alt: "Puma",
    linkUrl: "/danh-muc/giay-da-banh-PUMA",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_4.jpg?v=2391",
    alt: "Mizuno",
    linkUrl: "/danh-muc/giay-da-banh-MIZUNO",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_5.jpg?v=2391",
    alt: "Joma",
    linkUrl: "/danh-muc/giay-da-banh-JOMA",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_6.jpg?v=2391",
    alt: "Asics",
    linkUrl: "/danh-muc/giay-da-banh-ASICS",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_7.jpg?v=2391",
    alt: "NMS",
    linkUrl: "/danh-muc/giay-da-banh-NMS",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_8.jpg?v=2391",
    alt: "KAMITO",
    linkUrl: "/danh-muc/giay-da-banh-KAMITO",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/brand_banner_9.jpg?v=2391",
    alt: "ZOCKER",
    linkUrl: "/danh-muc/giay-da-banh-ZOCKER",
  },
];

const positions = [
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/position_banner_1.jpg?v=2391",
    title: "HẬU VỆ",
    desc: "Dòng giày cho các chiến binh",
    linkUrl: "/danh-muc/giay-da-bong-danh-cho-hau-ve",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/position_banner_2.jpg?v=2391",
    title: "TIỀN VỆ TRUNG TÂM",
    desc: "Kiểm soát và điều tiết trận đấu",
    linkUrl: "/danh-muc/giay-da-bong-danh-cho-tien-ve-trung-tam",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/position_banner_3.jpg?v=2391",
    title: "TIỀN VỆ CÁNH",
    desc: "Tốc độ và sự đột phá",
    linkUrl: "/danh-muc/giay-da-bong-danh-cho-tien-ve-canh",
  },
  {
    img: "https://theme.hstatic.net/1000061481/1001035882/14/position_banner_4.jpg?v=2391",
    title: "TIỀN ĐẠO",
    desc: "Dòng giày cho các sát thủ vòng cấm",
    linkUrl: "/danh-muc/giay-da-bong-danh-cho-tien-dao",
  },
];

export default function HomePage() {
  return (
    <>
      <Slider />
      <div className="container page-content w-[90%] max-w-[1000px] mx-auto mt-10">
        {/* ===== Section: Bạn đang tìm ===== */}
        <Section title="BẠN ĐANG TÌM">
          {/* CHỈNH SỬA GRID: Đổi thành 12 cột (repeat(12, 1fr))
            (Responsive: 1 cột trên mobile, 12 cột trên desktop)
          */}
          <div className="category-grid grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* 1. Render 4 thẻ "large", mỗi thẻ chiếm 3 cột */}
            {categories.map((cat, index) => (
              <CategoryCard
                key={index}
                size={cat.size}
                imageUrl={cat.img}
                title={cat.title}
                description={cat.desc}
                alt={cat.alt}
                linkUrl={cat.linkUrl}
                gridClass="col-span-1 md:col-span-3"
              />
            ))}

            <Link
              to="/danh-muc/giay-da-bong-tre-em" // <-- 1. Đặt link ở đây
              id="small-card-kids"
              className="col-span-1 md:col-span-4 group" // 2. Thêm 'group'
            >
              <div
                className="category-card small block rounded-lg overflow-hidden shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl" // 3. Đổi 'hover:' thành 'group-hover:'
              >
                <img
                  src="https://theme.hstatic.net/1000061481/1001035882/14/index_banner_5.jpg?v=2391"
                  alt="For Kids"
                  className="w-full h-auto object-cover"
                />
              </div>
              <h4 className="category-card-caption caption-red text-sm uppercase font-bold mt-2.5 text-center px-2.5 text-gray-800 transition-colors group-hover:text-green-800">
                GIÀY ĐÁ BANH TRẺ EM
              </h4>
            </Link>
            <Link
              to="/danh-muc/ao-bong-da-chinh-hang"
              id="small-card-shirts"
              className="col-span-1 md:col-span-4 group"
            >
              <div
                className="category-card small block rounded-lg overflow-hidden shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl" // <-- 3. SỬA: Dùng "group-hover:"
              >
                <img
                  src="https://theme.hstatic.net/1000061481/1001035882/14/index_banner_6.jpg?v=2391"
                  alt="Áo Bóng Đá"
                  className="w-full h-auto object-cover"
                />
              </div>
              <h4 className="category-card-caption caption-green text-sm uppercase font-bold mt-2.5 text-center px-2.5 text-gray-800 transition-colors group-hover:text-green-800">
                ÁO BÓNG ĐÁ CHÍNH HÃNG
              </h4>
            </Link>
            <Link
              to="/danh-muc/qua-bong-da"
              id="small-card-ball"
              className="col-span-1 md:col-span-4 group"
            >
              <div
                className="category-card small block rounded-lg overflow-hidden shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl" // <-- 3. SỬA: Dùng "group-hover:"
              >
                <img
                  src="https://theme.hstatic.net/1000061481/1001035882/14/index_banner_7.jpg?v=2391"
                  alt="Quả Bóng Đá"
                  className="w-full h-auto object-cover"
                />
              </div>
              <h4 className="category-card-caption caption-green text-sm uppercase font-bold mt-2.5 text-center px-2.5 text-gray-800 transition-colors group-hover:text-green-800">
                QUẢ BÓNG ĐÁ
              </h4>
            </Link>
          </div>
        </Section>

        {/* ===== Section: Thương hiệu ===== */}
        <Section title="THƯƠNG HIỆU">
          <div className="brand-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {brands.map((brand, index) => (
              <BrandCard
                key={index}
                imageUrl={brand.img}
                alt={brand.alt}
                linkUrl={brand.linkUrl}
              />
            ))}
          </div>
        </Section>

        {/* ===== Section: Chọn giày theo vị trí ===== */}
        <Section title="CHỌN GIÀY THEO VỊ TRÍ">
          <div className="position-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {positions.map((pos, index) => (
              <PositionCard
                key={index}
                imageUrl={pos.img}
                title={pos.title}
                description={pos.desc}
                linkUrl={pos.linkUrl}
              />
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
