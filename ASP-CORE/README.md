# ASP.NET Core MVC (.NET 10) — MT Cinema Store

> **Bài tập cá nhân môn Phát triển ứng dụng Thương mại Điện tử (UEH)**  
> **Sinh viên thực hiện:** Lê Nguyễn Minh Trung  
> **MSSV:** `87242020358`  
> **Website triển khai (Somee):** http://uehptudw87242020358.somee.com  
> **Repository GitHub:** https://github.com/gnurt169-max/PTUDTMDT_TrungLNM/tree/main/ASP-CORE

---

## 1. Mục tiêu website

**MT Cinema Store** là website cửa hàng trực tuyến kinh doanh đĩa phim bản quyền (Blu-ray 4K, Steelbook, ấn bản sưu tầm) được xây dựng theo kiến trúc **ASP.NET Core MVC (.NET 10)**. Dự án mô phỏng quy trình mua sắm trực tuyến hoàn chỉnh từ quản lý danh mục sản phẩm/thể loại, tải lên hình ảnh poster, tìm kiếm – lọc sản phẩm, giỏ hàng lưu bằng Session cho tới đặt hàng (Checkout), lưu đơn vào SQL Server và gửi email xác nhận tự động qua Gmail SMTP.

---

## 2. Công nghệ sử dụng

- **Nền tảng & Framework:** .NET 10 SDK (LTS), ASP.NET Core MVC
- **ORM & Cơ sở dữ liệu:** Entity Framework Core 10, Microsoft SQL Server (lưu trữ trên Somee.com)
- **Xác thực người dùng:** ASP.NET Core Identity (`Individual Accounts`)
- **Quản lý giỏ hàng:** ASP.NET Core Session + `Newtonsoft.Json`
- **Gửi email xác nhận:** `System.Net.Mail.SmtpClient` kết nối `smtp.gmail.com` (cổng 587, SSL/TLS với Google App Password)
- **Giao diện (Frontend):** Bootstrap 5, Bootstrap Icons, Google Fonts (`Be Vietnam Pro`), thiết kế responsive tương thích máy tính và điện thoại
- **Triển khai (Hosting):** IIS trên Somee.com (`ASP.NET Core Module V2`)

---

## 3. Các chức năng chính

1. **Quản lý tài khoản (Identity):** Đăng ký, xác nhận tài khoản, đăng nhập, đăng xuất và lưu trữ người dùng trong bảng `AspNetUsers`.
2. **Quản lý sản phẩm (`Movies`):**
   - Xem danh sách dạng lưới responsive, tìm kiếm theo từ khóa và lọc nhanh theo thể loại.
   - Xem chi tiết, thêm mới, chỉnh sửa, xóa sản phẩm (CRUD).
   - Kiểm tra dữ liệu hợp lệ bằng Data Annotations và Custom Validation (`CheckDateGreaterThanTodayAttribute`, `GenreAttribute`).
   - Tự động khởi tạo dữ liệu cửa hàng gồm **4 thể loại** và **6 sản phẩm phim bản quyền** kèm poster riêng (`DbInitializer`).
3. **Quản lý thể loại (`Genres`):** Thêm, xem chi tiết, sửa, xóa thể loại và liên kết khóa ngoại với `Movies`.
4. **Upload & hiển thị hình ảnh:**
   - Upload ảnh poster trực tiếp vào `wwwroot/images/` với tên file ngẫu nhiên (`Guid`), xem trước ảnh ngay trên form.
   - Có ảnh mặc định `/images/no-image.jpg` khi không chọn ảnh, và tự động giữ ảnh cũ khi chỉnh sửa mà không chọn ảnh mới.
5. **Giỏ hàng (Session Shopping Cart):**
   - Thêm sản phẩm vào giỏ, tăng/giảm số lượng, xóa sản phẩm và tự động tính tổng tiền VNĐ.
   - Hiển thị tóm tắt số lượng sản phẩm và tổng tiền ngay trên thanh điều hướng (`_LoginPartial` + `Summary.cshtml`).
6. **Thanh toán & Xác nhận đơn hàng (`Checkout`):**
   - Biểu mẫu nhập thông tin giao hàng kèm kiểm tra hợp lệ và cột tóm tắt đơn hàng.
   - Lưu đơn hàng vào 3 bảng `HoaDons`, `ChiTietHoaDons`, `ShippingDetails` trên SQL Server, gửi email xác nhận cho khách hàng và làm trống Session giỏ hàng.

---

## 4. Cấu trúc thư mục

```text
ASP-CORE/
├── README.md                              # Tài liệu mô tả dự án và hướng dẫn chạy
├── SourceCode/                            # Mã nguồn ASP.NET Core MVC (.NET 10)
│   ├── 87242020358_LeNguyenMinhTrung.csproj
│   ├── Program.cs                         # Khởi tạo dịch vụ (DbContext, Identity, Session, Routing, Seed)
│   ├── appsettings.example.json           # File cấu hình mẫu (đã ẩn mật khẩu và secrets)
│   ├── .gitignore                         # Loại trừ bin/, obj/, publish/, appsettings.json
│   ├── Controllers/
│   │   ├── MoviesController.cs            # CRUD sản phẩm, Upload ảnh, Giỏ hàng, Checkout
│   │   ├── GenresController.cs            # CRUD thể loại
│   │   └── HomeController.cs
│   ├── Models/
│   │   ├── Movie.cs                       # Thông tin sản phẩm phim
│   │   ├── Genre.cs                       # Thể loại phim
│   │   ├── HoaDon.cs                      # Hóa đơn đặt hàng
│   │   ├── ChiTietHoaDon.cs               # Chi tiết từng sản phẩm trong hóa đơn
│   │   └── ShippingDetail.cs              # Thông tin giao hàng
│   ├── Validation/
│   │   ├── CheckDateGreaterThanTodayAttribute.cs
│   │   └── GenreAttribute.cs
│   ├── Data/
│   │   ├── ApplicationDbContext.cs        # DbContext kết nối SQL Server
│   │   └── DbInitializer.cs               # Khởi tạo 4 thể loại & 6 sản phẩm mẫu cửa hàng
│   ├── Extension/
│   │   ├── SessionExtensions.cs           # Lưu/đọc đối tượng JSON trong Session
│   │   └── EmailServiceNew.cs             # Dịch vụ gửi email qua Gmail SMTP
│   ├── Migrations/                        # Các bản EF Core Migration (InitialCreate, Movie, HoaDon, Shipping)
│   ├── Views/                             # Giao diện Razor Views (Movies, Genres, Shared)
│   └── wwwroot/                           # Tài nguyên tĩnh (CSS, JS, Bootstrap, ảnh poster)
└── Report/
    ├── BaiTap_CaNhan_ASP_CORE_LMS.docx    # Báo cáo kết quả thực hiện (file Word)
    └── images/                            # Ảnh chụp màn hình minh chứng thực tế
```

---

## 5. Hướng dẫn cấu hình & chạy dự án

### Bước 1: Yêu cầu môi trường
- Cài đặt **.NET 10 SDK** (`dotnet --version` hiển thị `10.0.xxx`).
- Cài đặt công cụ EF Core CLI (nếu cần chạy migration):
  ```bash
  dotnet tool install --global dotnet-ef --version "10.0.*"
  ```

### Bước 2: Cấu hình Cơ sở dữ liệu và Gmail (Secrets)
> **Lưu ý bảo mật:** File `appsettings.json` chứa thông tin nhạy cảm không được commit lên GitHub.

1. Di chuyển vào thư mục mã nguồn:
   ```bash
   cd ASP-CORE/SourceCode
   ```
2. Sao chép file cấu hình mẫu thành `appsettings.json`:
   ```bash
   cp appsettings.example.json appsettings.json
   ```
3. Mở `appsettings.json` và điền thông tin kết nối SQL Server (giữ `;TrustServerCertificate=True` ở cuối chuỗi kết nối) cùng địa chỉ Gmail và **Google App Password** 16 ký tự của bạn:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "workstation id=<TEN_DB>.mssql.somee.com;packet size=4096;user id=<SQL_LOGIN>;pwd=<SQL_PASSWORD>;data source=<TEN_DB>.mssql.somee.com;persist security info=False;initial catalog=<TEN_DB>;TrustServerCertificate=True"
     },
     "Email": {
       "Address": "your-email@gmail.com",
       "AppPassword": "your-16-char-google-app-password"
     }
   }
   ```

### Bước 3: Khôi phục package, cập nhật CSDL và chạy ứng dụng
```bash
# Khôi phục các gói NuGet
dotnet restore

# Tạo/cập nhật bảng vào SQL Server từ thư mục Migrations
dotnet ef database update

# Tin cậy chứng chỉ HTTPS (chỉ cần làm 1 lần trên máy mới)
dotnet dev-certs https --trust

# Chạy ứng dụng
dotnet run --launch-profile https
```
Mở trình duyệt tại địa chỉ `https://localhost:<port>` hiển thị ở dòng `Now listening on` trong terminal để sử dụng website.
