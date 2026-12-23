using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using _87242020358_LeNguyenMinhTrung.Models;

namespace _87242020358_LeNguyenMinhTrung.Data;

public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : IdentityDbContext(options)
{
    public DbSet<Movie> Movies { get; set; }
    public DbSet<Genre> Genres { get; set; }
    public DbSet<ChiTietHoaDon> ChiTietHoaDons { get; set; }
    public DbSet<HoaDon> HoaDons { get; set; }
    public DbSet<ShippingDetail> ShippingDetails { get; set; }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        // Tự động xác nhận email cho tài khoản mới đăng ký để đăng nhập và Quên mật khẩu hoạt động ngay
        foreach (var entry in ChangeTracker.Entries<IdentityUser>())
        {
            if (entry.State == EntityState.Added && !entry.Entity.EmailConfirmed)
            {
                entry.Entity.EmailConfirmed = true;
            }
        }
        return base.SaveChangesAsync(cancellationToken);
    }
}
