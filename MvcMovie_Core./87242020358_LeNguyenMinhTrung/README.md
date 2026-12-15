# Movie Store — ASP.NET Core MVC (.NET 10)

**Sinh viên thực hiện:** Lê Nguyễn Minh Trung  
**MSSV:** 87242020358  
**Học phần:** Phát triển ứng dụng Thương mại Điện tử (UEH)

---

## 1. Mục tiêu Website
Xây dựng ứng dụng web bán phim trực tuyến theo mô hình **ASP.NET Core MVC (.NET 10)** kết nối cơ sở dữ liệu **SQL Server (Somee)**, hỗ trợ quản lý danh mục phim và thể loại, upload hình ảnh sản phẩm, giỏ hàng lưu trong Session, thanh toán đơn hàng và gửi email xác nhận tự động qua Gmail SMTP.

## 2. Công nghệ sử dụng
- **Framework:** ASP.NET Core MVC (`.NET 10.0`)
- **ORM & CSDL:** Entity Framework Core `10.0.*`, Microsoft SQL Server (Somee)
- **Xác thực:** ASP.NET Core Identity (`Individual` accounts)
- **Session & JSON:** `Microsoft.AspNetCore.Session`, `Microsoft.AspNetCore.Mvc.NewtonsoftJson`
- **Gửi Email:** `System.Net.Mail.SmtpClient` (Gmail SMTP + App Password)
- **Giao diện:** Razor Views, Bootstrap 5, responsive CSS

## 3. Chức năng chính
- **Quản lý Thể loại (`Genres`):** Xem danh sách, thêm, sửa, xóa thể loại phim.
- **Quản lý Phim (`Movies`):** Xem dạng lưới (grid), thêm, sửa, xóa phim; kiểm tra dữ liệu đầu vào (`CheckDateGreaterThanTodayAttribute`, `GenreAttribute`).
- **Upload hình ảnh:** Upload ảnh poster lưu vào `wwwroot/images/` với tên ngẫu nhiên; tự động dùng ảnh mặc định `/images/no-image.jpg` nếu không upload và giữ nguyên ảnh cũ khi chỉnh sửa nếu không chọn ảnh mới.
- **Giỏ hàng (Session):** Thêm phim vào giỏ (`AddToCart`), xóa khỏi giỏ (`RemoveFromCart`), tự động tính tổng tiền và hiển thị tóm tắt giỏ hàng trên thanh điều hướng (`_LoginPartial` + `Summary.cshtml`).
- **Thanh toán (`Checkout`):** Nhập thông tin giao hàng (`ShippingDetail`), lưu đơn hàng (`HoaDon`, `ChiTietHoaDon`) và thông tin giao hàng vào SQL Server, gửi email xác nhận đơn hàng và xóa Session giỏ hàng.

## 4. Cấu trúc thư mục
```text
87242020358_LeNguyenMinhTrung/
├── Controllers/
│   ├── GenresController.cs
│   ├── HomeController.cs
│   └── MoviesController.cs
├── Data/
│   ├── ApplicationDbContext.cs
│   └── Migrations/
├── Extension/
│   ├── EmailServiceNew.cs
│   └── SessionExtensions.cs
├── Models/
│   ├── ChiTietHoaDon.cs
│   ├── Genre.cs
│   ├── HoaDon.cs
│   ├── Movie.cs
│   └── ShippingDetail.cs
├── Validation/
│   ├── CheckDateGreaterThanTodayAttribute.cs
│   └── GenreAttribute.cs
├── Views/
│   ├── Genres/
│   ├── Movies/
│   └── Shared/
├── wwwroot/
│   ├── css/site.css
│   └── images/no-image.jpg
├── appsettings.example.json
├── Program.cs
└── 87242020358_LeNguyenMinhTrung.csproj
```

## 5. Cấu hình Cơ sở dữ liệu & Email
1. Sao chép file `appsettings.example.json` thành `appsettings.json`:
   ```bash
   cp appsettings.example.json appsettings.json
   ```
2. Điền chuỗi kết nối SQL Server vào `ConnectionStrings:DefaultConnection` (giữ `;TrustServerCertificate=True` ở cuối).
3. Điền địa chỉ Gmail và **App Password** 16 ký tự (tạo tại Google Account → Security → App passwords) vào mục `Email:Address` và `Email:AppPassword`.
4. *(Lưu ý bảo mật)* Không commit `appsettings.json` lên GitHub; file đã được loại trừ trong `.gitignore`.

## 6. Hướng dẫn khôi phục package & chạy dự án
Yêu cầu máy đã cài **.NET 10 SDK**.

```bash
# 1. Di chuyển vào thư mục dự án
cd 87242020358_LeNguyenMinhTrung

# 2. Khôi phục các gói NuGet
dotnet restore

# 3. Cập nhật cơ sở dữ liệu từ Migrations (sau khi đã cấu hình appsettings.json)
dotnet ef database update

# 4. Chạy ứng dụng (HTTPS)
dotnet run --launch-profile https
```

Mở trình duyệt tại địa chỉ `https://localhost:<port>` được in ở dòng `Now listening on` trong terminal.

### Đóng gói Publish (deploy lên Somee)
```bash
dotnet publish -c Release -o ./publish
```
Nén toàn bộ nội dung bên trong thư mục `publish/` thành `publish.zip` (file `web.config` nằm ở thư mục gốc của file zip) và upload lên Somee File Manager.
