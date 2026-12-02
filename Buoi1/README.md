# Single Page Portfolio — Lê Nguyễn Minh Trung
> **Môn học:** Phát triển Ứng dụng Thương mại Điện tử (PTTMĐT)  
> **Sinh viên:** Lê Nguyễn Minh Trung | **Ngày sinh:** 16/09/2001  
> **Định vị:** Chuyên viên Công nghệ & Thương mại Điện tử (*Technology & E-Commerce Specialist*)  
> **Học vấn:** Cử nhân Khoa học Máy tính (HCMUT) · Thương mại Điện tử (UEH)  
> **Đơn vị công tác:** Kỹ thuật viên Pro — FPT Telecom  

---

## 🌟 Giới thiệu Tổng quan (Executive Summary)

Trang web tĩnh cá nhân (Single Page Portfolio) được thiết kế và xây dựng trọn vẹn trong **DUY NHẤT MỘT FILE `index.html`** theo chuẩn phong cách **Minimalist / Modern Tech kết hợp gam màu ấm (Warm Amber / Copper, Slate, Indigo & Rose)** lịch sự, sang trọng và chuẩn mực học thuật.

Website truyền tải thông điệp cốt lõi: **Điểm giao thoa giữa tư duy hạ tầng kỹ thuật máy tính vững chắc (Bách Khoa - FPT) và tầm nhìn thương mại điện tử hiện đại từ UEH** — tạo ra những sản phẩm số vận hành ổn định, sẵn sàng cao và gia tăng tỷ lệ chuyển đổi kinh doanh thực tế.

---

## 🚀 Các điểm nổi bật về Kỹ thuật & Thiết kế UI/UX

1. **Chuẩn Semantic HTML5, W3C & SEO Toàn diện:**
   - Cấu trúc thẻ ngữ nghĩa chuẩn W3C (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
   - Tích hợp **Schema.org Structured Data (JSON-LD Person)** giúp công cụ tìm kiếm nhận diện chính xác thực thể cá nhân, học vấn và đơn vị công tác.
   - Thẻ Meta OpenGraph, Description, Canonical, Favicon SVG nội tuyến.

2. **Hệ thống Giao diện Hiện đại (Modern UI/UX):**
   - **Bảng màu sang trọng (Slate / Indigo / Amber / Rose):** Kết hợp nền Stone/Slate tinh tế cùng điểm nhấn Warm Amber (`#D97706`), Indigo công nghệ và sắc hoa Rose tri ân.
   - **Glassmorphism (Kính mờ cao cấp):** Các card nội dung dùng `backdrop-blur-md`, viền sáng nhẹ (`border border-white/20` / `dark:border-white/10`) và bóng đổ mềm tự nhiên.
   - **Thanh tiến trình đọc (Scroll Progress Bar):** 1 line mỏng gradient (`Amber -> Rose -> Indigo`) ở mép trên cùng màn hình hiển thị trực quan % cuộn trang.
   - **Scroll-triggered Animations:** Hiệu ứng fade-in-up mượt mà khi cuộn tới từng section bằng `IntersectionObserver` thuần.
   - **Interactive Tech Tilt / Hover:** Hover vào card học vấn/kinh nghiệm có hiệu ứng nổi 3D nhẹ (`transform: translateY(-6px) scale(1.008)`) và viền gradient sáng bóng.
   - **Dark Mode / Light Mode Thông minh:** Chuyển đổi mượt mà và tự động ghi nhớ trạng thái người dùng qua `localStorage` cũng như nhận diện `prefers-color-scheme` của hệ điều hành.

3. **Bảng điều khiển tiện ích nổi (Floating Action Menu):**
   - **Nút Bật/Tắt Nhạc nền:** Kèm hiệu ứng visualizer 4 cột sóng âm thanh nhảy múa (dancing soundwave).
   - **Nút Bật/Tắt Bong bóng Lễ hội 20/11:** Cho phép người dùng linh hoạt ẩn bóng rơi khi cần tập trung đọc CV.
   - **Nút Mở Sổ Tri Ân 20/11:** Mở modal danh sách 10 lời chúc tri ân Thầy Cô.
   - **Bộ đếm bóng hoa tri ân (`#popped-count`):** Cập nhật theo thời gian thực số lượng bóng đã chạm nổ.
   - **Nút Cuộn nhanh lên đầu trang (Back to top):** Tự động xuất hiện khi cuộn qua 350px với chuyển động êm ái.

4. **Hệ thống Tương tác Lễ hội 20/11 & Âm thanh Tự chủ:**
   - **Hệ thống bong bóng rơi đa hình thái (Floating & Falling Bubbles):** Duy trì 15–20 bong bóng trên màn hình với 5 hình thái SVG vector (Bong bóng xà phòng gradient loáng gương, Trái tim pastel, Bông hoa nở rộ, Sách tri thức và Ngôi sao lấp lánh). Container để `pointer-events: none` và từng bong bóng có `pointer-events: auto`, đảm bảo click nổ bóng thoải mái mà không chặn tương tác văn bản/link bên dưới.
   - **Hiệu ứng Click nổ (Interactive Pop) & Confetti:** Kích hoạt thư viện **Canvas-Confetti CDN** bung hạt lấp lánh ngay tọa độ chuột/chạm.
   - **Âm thanh "Pop" chân thực:** Sinh trực tiếp bằng **Web Audio API** (`OscillatorNode` quét tần số 800Hz $\rightarrow$ 100Hz và `GainNode` decay trong 0.1s), không lo lỗi tải file ngoài.
   - **Toast Modal Lời chúc 20/11:** Bật popup kính mờ sang trọng hiển thị ngẫu nhiên 1 trong 10 câu chúc tri ân Thầy Cô sâu sắc kết nối tình thầy trò với hành trình khai sáng tri thức công nghệ và kinh doanh.
   - **Nhạc nền du dương (Dual-Engine Audio):** Nhúng bài nhạc không lời acoustic/piano ấm áp qua thẻ `<audio>` kèm bộ synthesizer ngũ cung Web Audio API fallback tự động 100% nếu offline, tự động bắt tương tác click đầu tiên để mở khóa âm thanh theo chuẩn bảo mật trình duyệt.

5. **Nội dung Profile Chi tiết:**
   - **Học vấn & Lộ trình phát triển:**
     - **2019 – 2023:** Cử nhân Khoa học Máy tính – Đại học Bách Khoa TP.HCM (HCMUT).
     - **2024 – Hiện tại:** Học viên Thương mại Điện tử – Đại học Kinh tế TP.HCM (UEH).
   - **Kinh nghiệm thực tiễn:**
     - **10/09/2024 – Hiện tại:** Kỹ thuật viên Pro – FPT Telecom.
   - **Triết lý môn học PTTMĐT:** Khẳng định thế mạnh giao thoa giữa tư duy hạ tầng kỹ thuật vững chắc với giải pháp kinh doanh số hiện đại (4 trụ cột: *High Availability & Speed*, *Frictionless Checkout*, *Real-time Inventory Management*, *Mobile-Commerce & Accessibility*).

---

## 📁 Cấu trúc Thư mục

```text
PTTMDT_LeNguyenMinhTrung/
├── index.html           # File trang chủ hoàn chỉnh DUY NHẤT (deploy root GitHub Pages / Vercel)
├── Buoi1/
│   ├── index.html       # Bản nộp bài tập Buổi 1 môn PTTMĐT (đồng bộ 100%)
│   └── README.md        # Tài liệu thuyết minh chi tiết
└── README.md            # Tài liệu thuyết minh tổng quan
```

---

## 🛠 Hướng dẫn Triển khai (Deployment Guide)

### Cách 1: Chạy trực tiếp trên trình duyệt máy tính
- Mở trực tiếp file `index.html` bằng Google Chrome, Safari, Firefox hoặc Microsoft Edge.

### Cách 2: Triển khai lên GitHub Pages
1. Khởi tạo Git repository trong thư mục:
   ```bash
   git init
   git add .
   git commit -m "feat: complete single-file portfolio for Le Nguyen Minh Trung"
   git branch -M main
   ```
2. Tạo repository mới trên GitHub và push mã nguồn lên:
   ```bash
   git remote add origin https://github.com/<tai-khoan-github>/PTTMDT_LeNguyenMinhTrung.git
   git push -u origin main
   ```
3. Vào **Settings** > **Pages** trên GitHub > Chọn branch `main` và folder `/ (root)` > Nhấn **Save**. Website sẽ live trong vòng 1-2 phút.

### Cách 3: Triển khai lên Vercel / Netlify
- Import repository từ GitHub vào Vercel / Netlify, framework chọn **Other / Static HTML**, hệ thống sẽ tự động nhận diện file `index.html` và deploy chỉ sau 1 click.
# PTUDTMDT_TrungLNM
