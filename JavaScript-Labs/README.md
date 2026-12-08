# JavaScript Labs (Lab 08, Lab 09 & Lab 10)

Kho mã nguồn thực hành chuỗi bài tập **JavaScript (Lab 08, Lab 09, Lab 10)** thuộc học phần **Phát triển ứng dụng Thương mại điện tử** tại **Đại học Kinh tế TP.HCM (UEH)**, được tổ chức chuẩn hóa và triển khai trên GitHub Pages tại đường dẫn `/JavaScript-Labs/`.

---

## 1. Thông tin sinh viên

<img src="../avatar.jpg" alt="Lê Nguyễn Minh Trung" width="96" style="border-radius: 50%;" />

- **Họ và tên:** Lê Nguyễn Minh Trung
- **Mã số sinh viên (MSSV):** 87242020358
- **Lớp học phần:** 26C3INF50902701
- **Môn học:** Phát triển ứng dụng Thương mại điện tử
- **Trường:** Đại học Kinh tế TP.HCM (UEH)
- **GitHub cá nhân:** https://github.com/gnurt169-max/
- **GitHub Repository:** https://github.com/gnurt169-max/PTUDTMDT_TrungLNM

---

## 2. Sơ đồ cây cấu trúc thư mục `JavaScript-Labs/`

```text
JavaScript-Labs/
├── index.html                        # Trang chủ Portfolio cá nhân & điều hướng 3 bài Lab
├── README.md                         # Tài liệu mô tả dự án theo chuẩn nộp bài
├── css/
│   └── style.css                     # Stylesheet responsive chung cho Portfolio & các trang danh mục Lab
├── js/
│   └── main.js                       # Tương tác UI trang chủ (menu mobile, scroll progress, lọc kỹ năng, back-to-top)
├── Lab08/                            # Hoàn thiện đầy đủ Exercise 8.1 – 8.11 từ ch08-lab-start-master
│   ├── index.html                    # Danh mục điều hướng toàn bộ bài tập Lab 08
│   ├── exercise01.html               # Exercise 8.1: Kiểm tra trạng thái Bật/Tắt JavaScript & <noscript>
│   ├── lab08-walkthrough02.html      # Exercise 8.2 – 8.5: Embedding JS, Console, <noscript>, js/hello.js
│   ├── lab08-walkthrough06.html      # Exercise 8.6: String Objects vs Literals, Date, Math
│   ├── lab08-walkthrough07.html      # Exercise 8.7: Arrays & Loops (Bảng lịch 30 ngày)
│   ├── lab08-walkthrough08.html      # Exercise 8.8: Functions & Variable Scope
│   ├── lab08-walkthrough09.html      # Exercise 8.9: Anonymous Functions & Callbacks ($31.50)
│   ├── lab08-walkthrough10.html      # Exercise 8.10: Constructor Function order() & Methods
│   ├── lab08-walkthrough11.html      # Exercise 8.11: Arrays of Objects, flags & for...in Loop
│   ├── exercise.html                 # Bài tập mở rộng cuối chương (Travel Posts starter - giữ nguyên tham khảo)
│   ├── css/
│   │   ├── lab08.css
│   │   ├── theme.css
│   │   └── post-background.jpg
│   ├── js/
│   │   ├── hello.js
│   │   ├── lab08-walkthrough06.js
│   │   ├── lab08-walkthrough07.js
│   │   ├── lab08-walkthrough08.js
│   │   ├── lab08-walkthrough09.js
│   │   ├── lab08-walkthrough10.js
│   │   ├── lab08-walkthrough11.js
│   │   └── travel-data.js
│   ├── flags/                        # 10 ảnh cờ PNG gốc (BS, CA, DE, ES, GB, GH, GR, HU, IT, US)
│   ├── images/travel/                # Ảnh minh họa của bài mở rộng exercise.html
│   └── Lab08.pdf                     # Đề bài Lab 08 gốc
├── Lab09/                            # Hoàn thiện đầy đủ Exercise 9.1 – 9.8 từ ch09-lab-start-master
│   ├── index.html                    # Danh mục điều hướng toàn bộ bài tập Lab 09
│   ├── lab09-walkthrough01.html      # Exercise 9.1: Basic DOM Selection
│   ├── lab09-walkthrough02.html      # Exercise 9.2: DOM Family Relations (childNodes & nodeType)
│   ├── lab09-walkthrough03.html      # Exercise 9.3: Modifying the DOM (createElement & removeChild)
│   ├── lab09-walkthrough04.html      # Exercise 9.4: Simple Event Handling (click, mouseover/mouseout, setTimeout)
│   ├── lab09-walkthrough05.html      # Exercise 9.5 & 9.6: Load Events & Debugging (window load, e.target.id)
│   ├── lab09-walkthrough07.html      # Exercise 9.7: Working With Forms (focus & blur)
│   ├── lab09-walkthrough08.html      # Exercise 9.8: Form Validation (submit, preventDefault & #errors)
│   ├── css/lab09.css
│   ├── js/                           # lab09-walkthrough01.js .. 05.js, 07.js, 08.js
│   ├── images/                       # Ảnh bài viết & thư mục art/
│   ├── flags/                        # 10 ảnh cờ PNG
│   └── Lab09.pdf                     # Đề bài Lab 09 gốc
└── Lab10/                            # Hoàn thiện đầy đủ Exercise 10.1 – 10.10 từ ch10-lab-start-master
    ├── index.html                    # Danh mục điều hướng toàn bộ bài tập Lab 10
    ├── lab10-walkthrough01.html      # Exercise 10.1 & 10.2: Setup jQuery (HTTPS + fallback) & Basic Selectors
    ├── lab10-walkthrough03.html      # Exercise 10.3: Advanced Selectors (:nth-child, :contains)
    ├── lab10-walkthrough04.html      # Exercise 10.4: jQuery Listeners (.on / .off chaining)
    ├── lab10-walkthrough05.html      # Exercise 10.5: Inserting DOM Elements (insertBefore)
    ├── lab10-walkthrough06.html      # Exercise 10.6: Simple jQuery Animation (fade & slide)
    ├── lab10-walkthrough07.html      # Exercise 10.7: Image Preview Popover Animation
    ├── lab10-walkthrough08.html      # Exercise 10.8: Complex Chained Animations (.animate)
    ├── lab10-walkthrough09.html      # Exercise 10.9: GET Requests ($.get & $.each)
    ├── lab10-walkthrough10.html      # Exercise 10.10: jqXHR Handling (.done / .fail / .always)
    ├── data/cities.json              # Dữ liệu JSON cục bộ cho Ex 10.9 & 10.10 (tương thích HTTPS GitHub Pages)
    ├── css/                          # lab10.css, effects.css, popover.css, consume.css
    ├── js/                           # jquery-3.1.1.min.js & lab10-walkthrough02.js .. 10.js
    ├── images/                       # ajax-loader.gif, art/, travel/small & medium
    └── Lab10.pdf                     # Đề bài Lab 10 gốc
```

---

## 3. Mô tả ngắn gọn 3 bài Lab

| Lab | Chủ đề | Trạng thái | Nội dung trọng tâm |
| :--- | :--- | :---: | :--- |
| **Lab 08** | JavaScript 1: Language Foundations | **Hoàn thành** | Nhúng script nội tuyến/ngoài, `<noscript>`, `console.log/warn/error`, `String`/`Date`/`Math`, mảng & vòng lặp lịch, hàm & phạm vi biến, callback ẩn danh tính thuế, Constructor Function `order()` và duyệt mảng đối tượng quốc gia (`for...in`). |
| **Lab 09** | JavaScript 2: DOM and Events | **Hoàn thành** | Truy vấn DOM (`getElementById`, `querySelectorAll`), duyệt `childNodes` theo `nodeType`, tạo/xóa phần tử (`createElement`, `removeChild`), sự kiện `click`/`mouseover`/`mouseout`/`load`/`focus`/`blur` và Form Validation chặn `submit` hiển thị lỗi vào `#errors`. |
| **Lab 10** | JavaScript 3: jQuery | **Hoàn thành** | Thiết lập jQuery (HTTPS CDN + fallback local), bộ chọn cơ bản & nâng cao, xâu chuỗi sự kiện `.on`/`.off`, chèn DOM động, hoạt ảnh `fade`/`slide`/`.animate()`, Image Preview Popover và AJAX `$.get()` + `jqXHR` (`.done`/`.fail`/`.always`) với `data/cities.json`. |

---

## 4. Hướng dẫn truy cập trực tuyến qua GitHub Pages

Sau khi đẩy mã nguồn lên nhánh `main` của repository `PTUDTMDT_TrungLNM` (với GitHub Pages cấu hình **Deploy from a branch** → `main` → `/ (root)`), truy cập trực tiếp tại:

- **Trang chủ JavaScript Labs Portfolio:** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/JavaScript-Labs/
- **Danh mục Lab 08 (Exercise 8.1 – 8.11):** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/JavaScript-Labs/Lab08/
- **Trang Lab 09 (DOM & Events):** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/JavaScript-Labs/Lab09/
- **Trang Lab 10 (jQuery):** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/JavaScript-Labs/Lab10/

### Kiểm tra nhanh trên máy cục bộ (Local)
1. Mở `JavaScript-Labs/index.html` trực tiếp trên trình duyệt hoặc khởi chạy bằng tiện ích **Live Server** trong VS Code.
2. Từ trang chủ, chọn **Mở danh mục Lab 08** (`Lab08/index.html`) để kiểm tra lần lượt từng bài Exercise `8.1` – `8.11`.
3. Mở Chrome DevTools (`F12` / `Cmd + Option + I`) → tab **Console** và **Network** để kiểm tra kết quả log và xác nhận toàn bộ tài nguyên tải thành công (`200 OK`).
