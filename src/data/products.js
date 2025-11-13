// src/data/products.js

// 1. (CẬP NHẬT) Định nghĩa sản phẩm với nhiều dữ liệu hơn
const product1 = {
  id: "joma-top-flex-2502",
  name: "JOMA TOP FLEX TF 2502 - TRẮNG/XANH MINT",
  price: 1550000,
  brand: "JOMA",
  description:
    "Joma Top Flex là mẫu giày 'quốc dân' được rất nhiều cầu thủ futsal chuyên nghiệp và nghiệp dư tin dùng. Nổi tiếng với độ bền, sự thoải mái và phần upper bằng da tự nhiên siêu mềm.",
  galleryImages: [
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2502-trang-xanh-mint-tojs2302tf-01_1cf1e5b128c740a8bf70ac6477b66a87_grande.jpg", // Ảnh chính
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2502-trang-xanh-mint-tojs2302tf-02_2da00ab78f7e4f00996c56b7c52a42b9_grande.jpg", // Thumbnail 1
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2502-trang-xanh-mint-tojs2302tf-03_94e2b02bf41e41d8b671cc815e100806_grande.jpg", // Thumbnail 2
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2502-trang-xanh-mint-tojs2302tf-04_1e3e7f6f58224c65a2da1e7c53d0e980_grande.jpg", // Thumbnail 3
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2502-trang-xanh-mint-tojs2302tf-05_c36e4f32c32442e5b72e0d3c01c0c204_grande.jpg", // Thumbnail 4
  ],
  availableSizes: ["39", "40", "40.5", "41", "42", "42.5"],
};

const product2 = {
  id: "joma-top-flex-2504-navy",
  name: "JOMA TOP FLEX TF 2504 - NAVY/TRẮNG",
  price: 1550000,
  brand: "JOMA",
  description:
    "Phiên bản màu Navy/Trắng thanh lịch của Joma Top Flex, giữ nguyên phom dáng và chất liệu da truyền thống.",
  galleryImages: [
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2504-navy-trang-tojs2304tf-01_12a7d767104b4d63a18a9134a413d42c_grande.jpg",
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2504-navy-trang-tojs2304tf-02_5990262b9b7e411baed00d3663b65551_grande.jpg",
  ],
  availableSizes: ["40", "41", "42"],
};

const product3 = {
  id: "joma-top-flex-2501-neon",
  name: "JOMA TOP FLEX TF 2501 - TRẮNG/VÀNG NEON",
  price: 1550000,
  brand: "JOMA",
  description:
    "Nổi bật trên sân với phiên bản Trắng/Vàng Neon. Vẫn là chất da thật siêu êm ái.",
  galleryImages: [
    "https://file.hstatic.net/1000061481/file/giay-da-bong-joma-top-flex-tf-2501-trang-vang-neon-tojs2301tf-01_95536da41712419ba8205f415309d435_grande.jpg",
  ],
  availableSizes: ["39", "41", "42.5"],
};

const product4 = {
  id: "nike-mercurial-vapor-15",
  name: "Giày đá bóng Nike Mercurial Vapor 15 Pro TF",
  price: 3329000,
  brand: "NIKE",
  description:
    "Nike Mercurial Vapor 15 Pro TF là mẫu giày đá bóng tốc độ hàng đầu, được thiết kế cho các cầu thủ chạy cánh và tiền đạo. Với công nghệ Zoom Air, nó mang lại cảm giác đàn hồi và bùng nổ.",
  galleryImages: [
    "https://file.hstatic.net/1000061481/article/giay-da-bong-nike-mercurial-vapor-15-pro-tf-turf-xanh-ngoc-dj5605-300-01_1b7596a2989c463ea7c71f9076f7f32e_large.jpg",
  ],
  availableSizes: ["40", "41", "42", "43"],
};

// 2. (CẬP NHẬT) Export dữ liệu
export const allProductsData = {
  "tat-ca": {
    pageTitle: "Tất Cả Sản Phẩm",
    products: [product1, product2, product3, product4],
  },
  "hang-moi-ve": {
    pageTitle: "Hàng Mới Về",
    products: [product1, product4], // (Ví dụ: thêm các sản phẩm mới nhất vào đây)
  },
  "giay-co-tu-nhien": {
    pageTitle: "Giày Cỏ Tự Nhiên (FG)",
    products: [product4], // Nike
  },
  "giay-co-nhan-tao": {
    pageTitle: "Giày Cỏ Nhân Tạo",
    products: [product1, product2, product3, product4],
  },
  "giay-futsal": {
    pageTitle: "Giày Futsal (Sân IC)",
    products: [product1],
  },
  "giay-da-bong-gia-re": {
    pageTitle: "Giày Giá Rẻ",
    products: [product1],
  },
  "giay-da-bong-tre-em": {
    pageTitle: "Giày Trẻ em",
    products: [product1],
  },
  "phien-ban-gioi-han": {
    pageTitle: "Phiên Bản Giới Hạn",
    products: [product1],
  },
  "giay-da-banh-nike": {
    pageTitle: "Giày Đá Banh NIKE",
    products: [product1, product4],
  },
  "giay-da-banh-adidas": {
    pageTitle: "Giày Đá Banh ADIDAS",
    products: [product1, product4],
  },
  "giay-da-banh-puma": {
    pageTitle: "Giày Đá Banh PUMA",
    products: [product1, product4],
  },
  "giay-da-banh-mizuno": {
    pageTitle: "Giày Đá Banh MIZUNO",
    products: [product1, product4],
  },
  "giay-da-banh-joma": {
    pageTitle: "Giày Đá Banh JOMA",
    products: [product1, product4],
  },
  "giay-da-banh-asics": {
    pageTitle: "Giày Đá Banh ASICS",
    products: [product1, product4],
  },
  "giay-da-banh-nms": {
    pageTitle: "Giày Đá Banh NMS",
    products: [product1, product4],
  },
  "giay-da-banh-kamito": {
    pageTitle: "Giày Đá Banh KAMITO",
    products: [product1, product4],
  },
  "giay-da-banh-zocker": {
    pageTitle: "Giày Đá Banh ZOCKER",
    products: [product1, product4],
  },
};
