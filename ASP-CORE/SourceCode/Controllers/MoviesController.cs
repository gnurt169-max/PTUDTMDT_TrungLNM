using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using _87242020358_LeNguyenMinhTrung.Data;
using _87242020358_LeNguyenMinhTrung.Extension;
using _87242020358_LeNguyenMinhTrung.Models;

namespace _87242020358_LeNguyenMinhTrung.Controllers
{
    public class MoviesController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly IWebHostEnvironment _env;
        private readonly IConfiguration _config;

        public MoviesController(ApplicationDbContext context, IWebHostEnvironment env, IConfiguration config)
        {
            _context = context;
            _env = env;
            _config = config;
        }

        // Lưu file ảnh vào wwwroot/images, trả về đường dẫn để lưu trong CSDL
        private async Task<string> SaveImageAsync(IFormFile file)
        {
            if (file == null || file.Length == 0) return null;
            var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" }.Contains(ext)) return null;
            var folder = Path.Combine(_env.WebRootPath, "images");
            Directory.CreateDirectory(folder);
            var fileName = Guid.NewGuid().ToString("N") + ext;
            using var stream = System.IO.File.Create(Path.Combine(folder, fileName));
            await file.CopyToAsync(stream);
            return "/images/" + fileName;
        }

        // GET: Movies
        public async Task<IActionResult> Index(string searchString, int? genreId)
        {
            var query = _context.Movies.Include(m => m.GenreObj).AsQueryable();

            if (!string.IsNullOrWhiteSpace(searchString))
            {
                var keyword = searchString.Trim();
                query = query.Where(m => m.Title.Contains(keyword) || (m.Summary != null && m.Summary.Contains(keyword)));
            }

            if (genreId.HasValue && genreId.Value > 0)
            {
                query = query.Where(m => m.GenreID == genreId.Value);
            }

            ViewBag.Genres = await _context.Genres.OrderBy(g => g.ID).ToListAsync();
            ViewBag.SelectedGenreId = genreId;
            ViewBag.SearchString = searchString;

            return View(await query.OrderByDescending(m => m.ID).ToListAsync());
        }

        // GET: Movies/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var movie = await _context.Movies
                .Include(m => m.GenreObj)
                .FirstOrDefaultAsync(m => m.ID == id);
            if (movie == null)
            {
                return NotFound();
            }

            return View(movie);
        }

        // GET: Movies/Create
        public IActionResult Create()
        {
            var genres = _context.Genres.OrderBy(g => g.ID).ToList();
            ViewData["GenreID"] = new SelectList(genres, "ID", "Name");
            ViewBag.GenresList = genres;
            return View();
        }

        // POST: Movies/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(Movie movie)
        {
            if (ModelState.IsValid)
            {
                // Không upload thì dùng ảnh mặc định
                movie.PicturePath = await SaveImageAsync(movie.PictureUpload) ?? "/images/no-image.jpg";
                _context.Add(movie);
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = $"Đã thêm sản phẩm \"{movie.Title}\" thành công!";
                return RedirectToAction(nameof(Index));
            }
            var genres = _context.Genres.OrderBy(g => g.ID).ToList();
            ViewData["GenreID"] = new SelectList(genres, "ID", "Name", movie.GenreID);
            ViewBag.GenresList = genres;
            return View(movie);
        }

        // GET: Movies/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var movie = await _context.Movies.FindAsync(id);
            if (movie == null)
            {
                return NotFound();
            }
            var genres = _context.Genres.OrderBy(g => g.ID).ToList();
            ViewData["GenreID"] = new SelectList(genres, "ID", "Name", movie.GenreID);
            ViewBag.GenresList = genres;
            return View(movie);
        }

        // POST: Movies/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, Movie movie)
        {
            if (id != movie.ID)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    var newPath = await SaveImageAsync(movie.PictureUpload);
                    if (newPath != null)
                        movie.PicturePath = newPath;
                    else if (string.IsNullOrEmpty(movie.PicturePath))
                        movie.PicturePath = "/images/no-image.jpg";

                    _context.Update(movie);
                    await _context.SaveChangesAsync();
                    TempData["SuccessMessage"] = $"Đã cập nhật sản phẩm \"{movie.Title}\" thành công!";
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!MovieExists(movie.ID))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            var genres = _context.Genres.OrderBy(g => g.ID).ToList();
            ViewData["GenreID"] = new SelectList(genres, "ID", "Name", movie.GenreID);
            ViewBag.GenresList = genres;
            return View(movie);
        }

        // GET: Movies/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var movie = await _context.Movies
                .Include(m => m.GenreObj)
                .FirstOrDefaultAsync(m => m.ID == id);
            if (movie == null)
            {
                return NotFound();
            }

            return View(movie);
        }

        // POST: Movies/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var movie = await _context.Movies.FindAsync(id);
            if (movie != null)
            {
                _context.Movies.Remove(movie);
                TempData["SuccessMessage"] = $"Đã xóa sản phẩm \"{movie.Title}\".";
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        // Xem giỏ hàng hiện tại
        public ActionResult Cart()
        {
            var hoaDon = HttpContext.Session.Get<HoaDon>("HoaDon");
            return View("AddToCart", hoaDon);
        }

        public ActionResult AddToCart(int id)
        {
            // Kiểm tra Id movie tồn tại hay không
            var movie = _context.Movies.Include(m => m.GenreObj).FirstOrDefault(x => x.ID == id);
            if (movie == null)
            {
                return RedirectToAction("Index");
            }

            var hoaDon = HttpContext.Session.Get<HoaDon>("HoaDon");

            // Kiểm tra sản phẩm đã có trong giỏ chưa
            var chiTietHoaDon = hoaDon.ChiTietHoaDons.FirstOrDefault(x => x.MaMovie == id);
            if (chiTietHoaDon == null)
            {
                chiTietHoaDon = new ChiTietHoaDon
                {
                    MaMovie = id,
                    MovieObj = movie,
                    SoLuong = 1
                };
                hoaDon.ChiTietHoaDons.Add(chiTietHoaDon);
            }
            else
            {
                chiTietHoaDon.SoLuong++;
            }

            hoaDon.TongTien = hoaDon.ChiTietHoaDons.Sum(x => x.SoLuong * x.MovieObj.Price);
            HttpContext.Session.Set<HoaDon>("HoaDon", hoaDon);

            return View(hoaDon);
        }

        public ActionResult DecreaseQuantity(int maMovies)
        {
            var hoaDon = HttpContext.Session.Get<HoaDon>("HoaDon");
            var chiTietHoaDon = hoaDon.ChiTietHoaDons.FirstOrDefault(x => x.MaMovie == maMovies);
            if (chiTietHoaDon != null)
            {
                if (chiTietHoaDon.SoLuong > 1)
                {
                    chiTietHoaDon.SoLuong--;
                }
                else
                {
                    hoaDon.ChiTietHoaDons.Remove(chiTietHoaDon);
                }
            }

            hoaDon.TongTien = hoaDon.ChiTietHoaDons.Sum(x => x.SoLuong * x.MovieObj.Price);
            HttpContext.Session.Set<HoaDon>("HoaDon", hoaDon);

            return View("AddToCart", hoaDon);
        }

        public ActionResult RemoveFromCart(int maMovies)
        {
            var hoaDon = HttpContext.Session.Get<HoaDon>("HoaDon");
            var chiTietHoaDon = hoaDon.ChiTietHoaDons.FirstOrDefault(x => x.MaMovie == maMovies);
            if (chiTietHoaDon != null)
            {
                hoaDon.ChiTietHoaDons.Remove(chiTietHoaDon);
            }

            hoaDon.TongTien = hoaDon.ChiTietHoaDons.Sum(x => x.SoLuong * x.MovieObj.Price);
            HttpContext.Session.Set<HoaDon>("HoaDon", hoaDon);

            return View("AddToCart", hoaDon);
        }

        public ActionResult Checkout()
        {
            ViewBag.Cart = HttpContext.Session.Get<HoaDon>("HoaDon");
            return View(new ShippingDetail { ReleaseDate = DateTime.Today.AddDays(3) });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<ActionResult> Checkout(ShippingDetail detail)
        {
            var hoaDon = HttpContext.Session.Get<HoaDon>("HoaDon");
            if (hoaDon.ChiTietHoaDons.Count == 0)
            {
                ModelState.AddModelError("", "Giỏ hàng của bạn đang trống. Vui lòng chọn sản phẩm trước khi thanh toán!");
            }

            if (ModelState.IsValid)
            {
                if (detail.ReleaseDate == default)
                {
                    detail.ReleaseDate = DateTime.Today.AddDays(3);
                }

                // Lưu đơn hàng vào CSDL trên Somee
                var order = new HoaDon { NgayLap = DateTime.Now, TongTien = hoaDon.TongTien };
                foreach (var ct in hoaDon.ChiTietHoaDons)
                {
                    order.ChiTietHoaDons.Add(new ChiTietHoaDon { MaMovie = ct.MaMovie, SoLuong = ct.SoLuong });
                }
                _context.HoaDons.Add(order);
                _context.ShippingDetails.Add(detail);
                await _context.SaveChangesAsync();

                // Soạn nội dung email (HtmlEncode để tránh chèn mã HTML)
                Func<string, string> enc = System.Net.WebUtility.HtmlEncode;
                StringBuilder body = new StringBuilder()
                    .AppendLine("<h3>Xác nhận đơn hàng mới - MT Cinema Store</h3><hr />")
                    .AppendLine("<p><strong>Danh sách sản phẩm:</strong></p><ul>");
                foreach (var ct in hoaDon.ChiTietHoaDons)
                {
                    var subtotal = ct.MovieObj.Price * ct.SoLuong;
                    body.AppendLine($"<li>{ct.SoLuong} x {enc(ct.MovieObj.Title)} (Thành tiền: {subtotal:N0} đ)</li>");
                }
                body.AppendLine("</ul>")
                    .AppendLine($"<p><strong>Tổng giá trị đơn hàng: {hoaDon.TongTien:N0} đ</strong></p><hr />")
                    .AppendLine($"<p><strong>Thông tin giao hàng:</strong><br/>Họ tên: {enc(detail.Name)}<br/>Địa chỉ: {enc(detail.Address)}<br/>Điện thoại: {enc(detail.Mobile)}</p>");

                var gmail = _config["Email:Address"];
                var appPassword = _config["Email:AppPassword"];
                if (!string.IsNullOrWhiteSpace(gmail) && !string.IsNullOrWhiteSpace(appPassword)
                    && gmail != "your@gmail.com")
                {
                    await EmailServiceNew.SendMailGoogleSmtp(gmail, detail.Email, "Xác nhận đơn hàng mới - MT Cinema Store",
                        body.ToString(), gmail, appPassword);
                }

                HttpContext.Session.Remove("HoaDon");
                return View("CheckoutCompleted");
            }

            ViewBag.Cart = hoaDon;
            return View(detail);
        }

        private bool MovieExists(int id)
        {
            return _context.Movies.Any(e => e.ID == id);
        }
    }
}
