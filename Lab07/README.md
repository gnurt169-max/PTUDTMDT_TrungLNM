# Lab 07: Advanced CSS – Layout (`Lab07/` (tại thư mục [Lab07](.)))

Thư mục tổng hợp bài thực hành **Chương 5/6: Advanced CSS – Layout (Nhóm 1 – Lab 07)** thuộc môn **Phát triển ứng dụng Thương mại điện tử** tại **Đại học Kinh tế TP.HCM (UEH)**.

---

## 1. Thông tin sinh viên

- **Họ và tên:** Lê Nguyễn Minh Trung
- **MSSV:** `87242020358`
- **Lớp học phần:** `26C3INF50902701`
- **GitHub cá nhân:** https://github.com/gnurt169-max/
- **GitHub Repository:** https://github.com/gnurt169-max/PTUDTMDT_TrungLNM
- **GitHub Pages (CSS Nâng Cao):** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/CSS-NangCao/

---

## 2. Mục tiêu Lab 07

- Hiểu và điều khiển luồng hiển thị (*Document Flow*) bằng thuộc tính `display`.
- Thành thạo định vị phần tử (`relative`, `absolute`) và kiểm soát thứ tự chồng lớp (`z-index`).
- Sử dụng `float` và `clear` để sắp xếp phần tử và xử lý nội dung bao quanh.
- Xây dựng bố cục nhiều cột (2 cột, 3 cột) và giao diện thích ứng (*Responsive Web Design*) với Media Queries và thẻ meta `viewport`.
- Tạo hiệu ứng tương tác và xử lý hình ảnh bằng CSS3: `transform`, `transition`, `filter` và `@keyframes` animation.
- Ứng dụng hệ thống lưới 12 cột và các thành phần giao diện của **Bootstrap**.

---

## 3. Cấu trúc thư mục

```text
Lab07/
├── index.html                        # Trang chủ Portfolio cá nhân & điều hướng Exercise 7.1 – 7.19
├── README.md                         # Tài liệu mô tả dự án Lab 07 (file này)
├── images/
│   └── avatar.jpg                    # Ảnh đại diện sinh viên hiển thị trên trang chủ
└── Lab CSS nâng cao/                 # Mã nguồn hoàn thiện toàn bộ bài tập Lab 07
    ├── bootstrap/                    # Thư viện Bootstrap (css, fonts, js) cho Exercise 7.19
    ├── images/                       # Tài nguyên hình ảnh phục vụ các Exercise 7.1 – 7.19
    ├── lab07-exercise01.html/.css    # Exercise 7.1: Document Flow
    ├── ...
    ├── lab07-exercise12.html         # Exercise 7.12 & 7.13: Media Queries + Viewport
    ├── lab07-exercise12-desktop.css  # Stylesheet Desktop (min-width: 481px)
    ├── lab07-exercise12-mobile.css   # Stylesheet Mobile (max-width: 480px)
    ├── ...
    └── lab07-exercise19.html         # Exercise 7.19: Using Bootstrap
```

---

## 4. Danh sách nhóm Exercise (7.1 – 7.19)

| Nhóm | Exercise | Nội dung chính | Tập tin thực thi |
| :-: | :--- | :--- | :--- |
| **1** | `7.1 – 7.4` | Document Flow (`display`), Relative Positioning, Absolute Positioning, Stacking (`z-index`) | `Lab CSS nâng cao/lab07-exercise01.html` – `04.html` |
| **2** | `7.5 – 7.9` | Floating Elements (`float: left/right`), Floating in Container, Multiple Items, `clear`, Image Overlay (`relative` + `absolute`) | `Lab CSS nâng cao/lab07-exercise05.html` – `09.html` |
| **3** | `7.10 – 7.13` | Two-Column Layout, Three-Column Layout, Media Queries (`desktop`/`mobile`), Viewport & Responsive Nav | `Lab CSS nâng cao/lab07-exercise10.html` – `12.html` *(7.13 tích hợp trên 7.12)* |
| **4** | `7.14 – 7.18` | CSS3 Transforms (`rotate`, `skew`, `translate`, `scale`), Transitions, More Transitions, Filters, `@keyframes` Animations | `Lab CSS nâng cao/lab07-exercise14.html` – `18.html` |
| **5** | `7.19` | Bootstrap Grid System 12 cột, `navbar`, `panel`, `list-group`, `jumbotron`, `button` và nested columns | `Lab CSS nâng cao/lab07-exercise19.html` |

> **Lưu ý:** Bộ file gốc không có `lab07-exercise13.html` riêng; toàn bộ yêu cầu của Exercise 7.13 (thẻ meta `viewport` và chuyển đổi điều hướng `<ul>` / `<select>` theo kích thước màn hình) được thực hiện trực tiếp trên bộ file của Exercise 7.12 (`lab07-exercise12.html`, `lab07-exercise12-desktop.css`, `lab07-exercise12-mobile.css`).

---

## 5. Hướng dẫn kiểm tra bài làm

### Kiểm tra trực tuyến (GitHub Pages)
- **Trang chủ Portfolio CSS Nâng Cao:** https://gnurt169-max.github.io/PTUDTMDT_TrungLNM/CSS-NangCao/
- Từ trang chủ, nhấn vào từng thẻ **Exercise 7.1 – 7.19** để mở trực tiếp bài thực hành tương ứng.

### Kiểm tra cục bộ (Local)
1. Mở file `CSS-NangCao/index.html` bằng trình duyệt hoặc tiện ích **Live Server** trên VS Code.
2. Kiểm tra các bài responsive (`7.10`, `7.11`, `7.12`/`7.13`, `7.19`) bằng cách co giãn cửa sổ trình duyệt hoặc bật DevTools Device Toolbar (`< 480px` và `>= 481px`).
3. Kiểm tra các bài hiệu ứng (`7.14 – 7.18`) bằng thao tác hover chuột và quan sát animation trên trình duyệt.
