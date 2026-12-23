using Microsoft.EntityFrameworkCore;
using _87242020358_LeNguyenMinhTrung.Models;

namespace _87242020358_LeNguyenMinhTrung.Data;

public static class DbInitializer
{
    public static async Task SeedAsync(ApplicationDbContext context)
    {
        // Đảm bảo có đủ 4 thể loại chuẩn cho cửa hàng
        var defaultGenres = new[]
        {
            "Khoa học Viễn tưởng",
            "Hành động – Phiêu lưu",
            "Hoạt hình – Gia đình",
            "Tâm lý – Chính kịch"
        };

        foreach (var genreName in defaultGenres)
        {
            if (!await context.Genres.AnyAsync(g => g.Name == genreName))
            {
                context.Genres.Add(new Genre { Name = genreName });
            }
        }
        await context.SaveChangesAsync();

        var genres = await context.Genres.ToListAsync();
        Genre FindGenre(string name) => genres.First(g => g.Name == name);

        var sciFi = FindGenre("Khoa học Viễn tưởng");
        var action = FindGenre("Hành động – Phiêu lưu");
        var animation = FindGenre("Hoạt hình – Gia đình");
        var drama = FindGenre("Tâm lý – Chính kịch");

        // Đảm bảo có tối thiểu 6 sản phẩm phim bản quyền kèm poster riêng
        var defaultMovies = new List<Movie>
        {
            new()
            {
                Title = "Hành Tinh Bão Cát: Hồi Kết",
                Summary = "Bản Blu-ray 4K sưu tầm với âm thanh Dolby Atmos, kể về hành trình giải mã nguồn năng lượng cổ đại trên hành tinh sa mạc kỳ bí.",
                ReleaseDate = new DateTime(2027, 5, 15),
                Genre = sciFi.ID.ToString(),
                GenreID = sciFi.ID,
                Price = 189000m,
                Rated = 4.9,
                PicturePath = "/images/poster-hanh-tinh-bao-cat.jpg"
            },
            new()
            {
                Title = "Chân Trời Lượng Tử",
                Summary = "Ấn bản Steelbook giới hạn theo chân đội phi hành gia vượt qua lỗ sâu thời gian nhằm tìm kiếm hành tinh mới cho nhân loại.",
                ReleaseDate = new DateTime(2027, 7, 20),
                Genre = sciFi.ID.ToString(),
                GenreID = sciFi.ID,
                Price = 159000m,
                Rated = 4.7,
                PicturePath = "/images/poster-chan-troi-luong-tu.jpg"
            },
            new()
            {
                Title = "Biệt Đội Bóng Đêm: Chiến Dịch Rạng Đông",
                Summary = "Bản Full HD không cắt cảnh với những pha truy đuổi nghẹt thở xuyên châu Âu nhằm ngăn chặn mạng lưới tội phạm công nghệ cao.",
                ReleaseDate = new DateTime(2027, 6, 10),
                Genre = action.ID.ToString(),
                GenreID = action.ID,
                Price = 149000m,
                Rated = 4.8,
                PicturePath = "/images/poster-biet-doi-bong-dem.jpg"
            },
            new()
            {
                Title = "Kho Báu Đảo Sương Mù",
                Summary = "Phiên bản đặc biệt kèm sách ảnh hậu trường, đồng hành cùng nhà thám hiểm trẻ đi tìm thành phố cổ thất lạc giữa đại dương.",
                ReleaseDate = new DateTime(2027, 8, 5),
                Genre = action.ID.ToString(),
                GenreID = action.ID,
                Price = 129000m,
                Rated = 4.6,
                PicturePath = "/images/poster-kho-bau-dao-suong-mu.jpg"
            },
            new()
            {
                Title = "Thung Lũng Đom Đóm",
                Summary = "Tác phẩm hoạt hình ấm áp tôn vinh tình bạn và phép màu thiên nhiên, đi kèm bản lồng tiếng Việt cùng phụ đề đa ngôn ngữ.",
                ReleaseDate = new DateTime(2027, 9, 12),
                Genre = animation.ID.ToString(),
                GenreID = animation.ID,
                Price = 119000m,
                Rated = 5.0,
                PicturePath = "/images/poster-thung-lung-dom-dom.jpg"
            },
            new()
            {
                Title = "Giai Điệu Mùa Thu Sài Gòn",
                Summary = "Câu chuyện sâu lắng về những người trẻ theo đuổi đam mê âm nhạc giữa lòng thành phố năng động, kèm đĩa nhạc phim OST gốc.",
                ReleaseDate = new DateTime(2027, 10, 18),
                Genre = drama.ID.ToString(),
                GenreID = drama.ID,
                Price = 99000m,
                Rated = 4.8,
                PicturePath = "/images/poster-giai-dieu-mua-thu.jpg"
            }
        };

        foreach (var movie in defaultMovies)
        {
            if (!await context.Movies.AnyAsync(m => m.Title == movie.Title))
            {
                context.Movies.Add(movie);
            }
        }

        // Xác nhận các tài khoản đã đăng ký trước đó nhưng chưa được confirm để đăng nhập & quên mật khẩu được ngay
        var unconfirmedUsers = await context.Users.Where(u => !u.EmailConfirmed).ToListAsync();
        foreach (var user in unconfirmedUsers)
        {
            user.EmailConfirmed = true;
        }

        await context.SaveChangesAsync();
    }
}
