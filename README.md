# Phát triển ứng dụng Thương mại điện tử — PTUDTMDT_TrungLNM

Kho lưu trữ tổng hợp các bài thực hành, dự án giao diện web (HTML5, CSS3) và tài liệu môn **Phát triển ứng dụng Thương mại điện tử** tại **Đại học Kinh tế TP.HCM (UEH)**.

---

## 1. Thông tin sinh viên

- **Họ và tên:** Lê Nguyễn Minh Trung
- **Mã số sinh viên (MSSV):** 87242020358
- **Lớp học phần:** 26C3INF50902701
- **Môn học:** Phát triển ứng dụng Thương mại điện tử
- **Trường:** Đại học Kinh tế TP.HCM (UEH)
- **GitHub cá nhân:** https://github.com/gnurt169-max/
- **GitHub Repository:** https://github.com/gnurt169-max/PTUDTMDT_TrungLNM

---

## 2. Tổng quan các bài thực hành & Liên kết GitHub Pages

| STT | Thư mục / Hạng mục | Nội dung chính | Tài liệu chi tiết | GitHub Pages trực tuyến |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `index.html` & `Buoi1/` | Trang Single Page Portfolio cá nhân (HTML5 Semantic, Responsive, Dark/Light Mode, hiệu ứng tương tác) | [Buoi1/README.md](Buoi1/README.md) | [Xem trang chủ](https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/) · [Xem Buổi 1](https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/Buoi1/) |
| 2 | `buoi3/baitap1/` | Bài tập thực hành HTML/CSS cơ bản (BIT-UEH): tách file `style.css`, định dạng văn bản, liên kết và hình khối CSS | — | [Xem Buổi 3 - BT1](https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/buoi3/baitap1/) |
| 3 | `CSS-CoBan/` | Portfolio tổng hợp **Lab 04: CSS Cơ Bản** gồm đầy đủ 13 bài thực hành (Exercise 4.1 – 4.13) | [CSS-CoBan/README.md](CSS-CoBan/README.md) | [Xem Portfolio CSS Cơ Bản](https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/CSS-CoBan/) · [Xem Lab 04](https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/CSS-CoBan/Lab04/) |
| 4 | `Lab CSS cơ bản/` | Bộ file mẫu gốc và đề bài `Lab04.pdf` từ giảng viên (giữ nguyên trạng để đối chiếu) | — | *(Tài liệu tham khảo gốc)* |

---

## 3. Cây cấu trúc thư mục gốc

```text
PTUDTMDT_TrungLNM/
├── README.md                         # Tài liệu tổng quan toàn bộ repository (file này)
├── index.html                        # Trang chủ Portfolio cá nhân (deploy tại root GitHub Pages)
├── Buoi1/
│   ├── index.html                    # Bản nộp bài thực hành Buổi 1
│   └── README.md                     # Tài liệu thuyết minh chi tiết Buổi 1
├── buoi3/
│   ├── baitap1/
│   │   ├── index.html                # Bài tập thực hành HTML/CSS cơ bản (BIT-UEH)
│   │   ├── style.css                 # Stylesheet cho bài tập Buổi 3
│   │   └── bt1.docx                  # Tài liệu yêu cầu / báo cáo Buổi 3
│   └── baitap1.zip                   # Gói nén bài tập Buổi 3
├── CSS-CoBan/
│   ├── index.html                    # Trang chủ Portfolio Lab 04: CSS Cơ Bản
│   ├── README.md                     # Tài liệu chi tiết 4 nhóm bài tập Lab 04 (Exercise 4.1 – 4.13)
│   ├── css/
│   │   └── style.css                 # Stylesheet chung cho Portfolio CSS Cơ Bản & Lab04/index.html
│   ├── images/
│   │   └── avatar.jpg                # Ảnh đại diện cá nhân
│   └── Lab04/
│       ├── index.html                # Trang danh mục tổng hợp Exercise 4.1 – 4.13
│       ├── images/                   # Tài nguyên ảnh chung cho các bài Lab 04
│       └── Exercise01/ .. Exercise13/# Mã nguồn hoàn thiện 13 bài tập Lab 04
└── Lab CSS cơ bản/                   # Bộ file mẫu gốc & Lab04.pdf (giữ nguyên trạng)
```

---

## 4. Điểm nhấn kỹ thuật xuyên suốt học phần

- **Cấu trúc HTML5 chuẩn ngữ nghĩa:** Sử dụng nhất quán các thẻ `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`.
- **Hệ thống CSS bài bản:** Thực hành đầy đủ từ Inline, Embedded đến External Style Sheets; làm chủ Selectors, Cascade/Specificity, CSS Reset, Box Model, CSS Sprite (`background-position`), đơn vị `rem`, Google Fonts và Responsive Design.
- **Tổ chức mã nguồn sạch & sẵn sàng triển khai:** Tất cả đường dẫn tương đối (`./`, `../images/...`) được kiểm tra kỹ để chạy ổn định trên cả môi trường local lẫn GitHub Pages.

---

## 5. Hướng dẫn kiểm tra cục bộ & Triển khai GitHub Pages

### Chạy cục bộ (Local)
1. Clone repository về máy:
   ```bash
   git clone https://github.com/gnurt169-max/PTUDTMDT_TrungLNM.git
   cd PTUDTMDT_TrungLNM
   ```
2. Mở trực tiếp `index.html`, `CSS-CoBan/index.html` hoặc `buoi3/baitap1/index.html` bằng trình duyệt (hoặc tiện ích **Live Server** trên VS Code).

### Triển khai trực tuyến (GitHub Pages)
1. Đẩy các thay đổi mới nhất lên nhánh `main`:
   ```bash
   git add .
   git commit -m "docs: add root README and complete Lab 04 CSS Co Ban"
   git push origin main
   ```
2. Trong Repository trên GitHub → **Settings** → **Pages** → chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)` → nhấn **Save**.
3. Truy cập trang chủ trực tuyến tại: https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/
