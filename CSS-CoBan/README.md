# Lab 04: CSS Cơ Bản (Exercise 4.1 – 4.13)

## 1. Thông tin sinh viên

- **Họ và tên:** Lê Nguyễn Minh Trung
- **Mã số sinh viên (MSSV):** 87242020358
- **Lớp học phần:** 26C3INF50902701
- **Môn học:** Phát triển ứng dụng Thương mại điện tử
- **Trường:** Đại học Kinh tế TP.HCM (UEH)
- **GitHub cá nhân:** https://github.com/gnurt169-max/
- **GitHub Repository:** https://github.com/gnurt169-max/PTUDTMDT_TrungLNM

---

## 2. Mục tiêu thực hiện Lab 04: CSS Cơ Bản

- Hiểu rõ vai trò của CSS trong việc tách biệt cấu trúc nội dung (HTML) với định dạng trình bày, góp phần tối ưu khả năng bảo trì và trải nghiệm người dùng (UX).
- Vận dụng linh hoạt 3 phương pháp nhúng CSS: Inline Styles, Embedded Style Sheets và External Style Sheets.
- Làm chủ hệ thống CSS Selectors (Element, Class, ID, Attribute, Pseudo-class và Contextual Selectors).
- Hiểu và kiểm soát cơ chế Cascade, tính kế thừa (Inheritance) và độ ưu tiên (Specificity) khi xử lý xung đột quy tắc.
- Áp dụng thành thạo CSS Reset, mô hình hộp (Box Model: `margin`, `border`, `padding`), định dạng nền, kỹ thuật CSS Sprite (`background-position`) và hệ thống Typography (`rem`, Google Fonts, định dạng đoạn văn bản).
- Xây dựng trang chủ Portfolio tổng hợp sạch sẽ, responsive và triển khai trực tuyến trên GitHub Pages.

---

## 3. Cây cấu trúc thư mục thực tế của `CSS-CoBan/`

```text
CSS-CoBan/
├── index.html                        # Trang chủ Portfolio giới thiệu & liên kết 4 nhóm Exercise
├── README.md                         # Tài liệu thuyết minh bài thực hành Lab 04
├── css/
│   └── style.css                     # Stylesheet chung cho trang chủ Portfolio và trang Lab04/index.html
├── images/
│   └── avatar.jpg                    # Ảnh đại diện cá nhân hiển thị trên Profile Card
└── Lab04/
    ├── index.html                    # Trang tổng hợp danh sách 13 bài tập Exercise 4.1 – 4.13
    ├── images/                       # Tài nguyên hình ảnh chung (central-park, flags, social, square, sprite...)
    ├── Exercise01/
    │   └── lab04-exercise01.html
    ├── Exercise02/
    │   └── lab04-exercise02.html
    ├── Exercise03/
    │   ├── lab04-exercise03.html
    │   └── lab04-exercise03.css
    ├── Exercise04/
    │   ├── lab04-exercise04.html
    │   └── lab04-exercise04.css
    ├── Exercise05/
    │   ├── lab04-exercise05.html
    │   └── lab04-exercise05.css
    ├── Exercise06/
    │   ├── lab04-exercise06.html
    │   └── lab04-exercise06.css
    ├── Exercise07/
    │   ├── lab04-exercise07.html
    │   └── lab04-exercise07.css
    ├── Exercise08/
    │   ├── lab04-exercise08.html
    │   └── lab04-exercise08.css
    ├── Exercise09/
    │   ├── lab04-exercise09.html
    │   └── lab04-exercise09.css
    ├── Exercise10/
    │   ├── lab04-exercise10.html
    │   └── lab04-exercise10.css
    ├── Exercise11/
    │   ├── lab04-exercise11.html
    │   └── lab04-exercise11.css
    ├── Exercise12/
    │   ├── lab04-exercise12.html
    │   └── lab04-exercise12.css
    └── Exercise13/
        ├── lab04-exercise13.html
        └── lab04-exercise13.css
```

---

## 4. Bảng mô tả chi tiết 4 nhóm Exercise (4.1 – 4.13)

| Nhóm | Exercise | Chủ đề chính | Kỹ thuật CSS trọng tâm | Đường dẫn bài làm |
| :--- | :--- | :--- | :--- | :--- |
| **Nhóm 1** | 4.1 | Adding Styles | Inline Styles qua thuộc tính `style="color: red; background-color: gray;"` | `Lab04/Exercise01/lab04-exercise01.html` |
| **Nhóm 1** | 4.2 | Embedded Style Sheets | Khối `<style>` trong `<head>`, xóa inline style tránh ghi đè, đặt `font-family` | `Lab04/Exercise02/lab04-exercise02.html` |
| **Nhóm 1** | 4.3 | External Style Sheets | Tách stylesheet sang `.css` ngoài và liên kết bằng `<link rel="stylesheet">` | `Lab04/Exercise03/lab04-exercise03.html` |
| **Nhóm 2** | 4.4 | Element, Class & ID Selectors | Bộ chọn thẻ, định danh cụ thể `h3#reviews`, lớp `.first` | `Lab04/Exercise04/lab04-exercise04.html` |
| **Nhóm 2** | 4.5 | Attribute Selectors | Chọn phần tử theo thuộc tính bắt đầu chuỗi `[title^="Calgary"]` | `Lab04/Exercise05/lab04-exercise05.html` |
| **Nhóm 2** | 4.6 | Pseudo Selectors & Lists | Trạng thái liên kết `:link`, `:visited`, `:hover` và thanh `nav` nằm ngang | `Lab04/Exercise06/lab04-exercise06.html` |
| **Nhóm 2** | 4.7 | Contextual Selectors | Các bộ chọn quan hệ trong DOM (`section p`, `section>p`, `h3+p`, `h3~p`) | `Lab04/Exercise07/lab04-exercise07.html` |
| **Nhóm 3** | 4.8 | CSS Cascade | Minh họa kế thừa và trọng số Specificity (`body` → `div` → `p` → `.last` → `#verylast`) | `Lab04/Exercise08/lab04-exercise08.html` |
| **Nhóm 3** | 4.9 | Borders, Margins & Padding | CSS Reset ở đầu file, Box Model cho `figure` và khoảng cách `h3+p+p` | `Lab04/Exercise09/lab04-exercise09.html` |
| **Nhóm 3** | 4.10 | Background Style & CSS Sprite | Hộp chia sẻ `figure div` và cắt icon từ `glyphicons-halflings.png` bằng `background-position` | `Lab04/Exercise10/lab04-exercise10.html` |
| **Nhóm 4** | 4.11 | CSS Font Sizes | Quy chuẩn cỡ chữ tương đối `rem` kết hợp fallback `px` cho trình duyệt cũ | `Lab04/Exercise11/lab04-exercise11.html` |
| **Nhóm 4** | 4.12 | CSS Fonts (Google Fonts) | Nhúng font **Lobster** và **Lato** qua Google Fonts HTTPS | `Lab04/Exercise12/lab04-exercise12.html` |
| **Nhóm 4** | 4.13 | CSS Paragraphs | Định dạng đoạn văn (`margin-bottom`, `text-align`, `text-indent`, `line-height`) và hiệu ứng chữ `h1` | `Lab04/Exercise13/lab04-exercise13.html` |

---

## 5. Đường dẫn triển khai trực tuyến trên GitHub Pages

- **Trang chủ Portfolio CSS Cơ Bản:** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/CSS-CoBan/
- **Trang tổng hợp Lab 04 (Exercise 4.1 – 4.13):** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/CSS-CoBan/Lab04/

---

## 6. Hướng dẫn nhanh cách kiểm tra & truy cập từng bài thực hành

### Cách 1: Kiểm tra trực tiếp trên máy cục bộ (Local)
1. Mở file `CSS-CoBan/index.html` bằng trình duyệt (Chrome, Edge, Safari hoặc Firefox) hoặc chạy bằng tiện ích **Live Server** trong VS Code.
2. Từ phần **4 Nhóm bài tập Lab 04**, nhấn vào từng liên kết `4.1` – `4.13` hoặc nút **Mở tổng hợp Lab 04** (`Lab04/index.html`) để mở kiểm tra trực quan từng bài tập.
3. Mở Chrome DevTools (`F12` / `Cmd + Option + I`) → tab **Network** và **Elements** để kiểm tra toàn bộ CSS, hình ảnh (`../images/...`) và Google Fonts đều tải thành công (`200 OK`).

### Cách 2: Đẩy lên GitHub & kích hoạt GitHub Pages
1. Kiểm tra thay đổi và đẩy mã nguồn lên nhánh `main`:
   ```bash
   git add CSS-CoBan
   git commit -m "feat: complete Lab 04 CSS Co Ban portfolio and exercises 4.1-4.13"
   git push origin main
   ```
2. Trên GitHub Repository → **Settings** → **Pages** → chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → nhấn **Save**.
3. Sau 1–2 phút, truy cập link GitHub Pages ở Mục 5 để kiểm tra trực tuyến.
