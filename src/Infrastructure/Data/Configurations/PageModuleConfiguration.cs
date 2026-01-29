using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using myweb.Domain.Entities;

namespace myweb.Infrastructure.Data.Configurations;

public class PageModuleConfiguration : IEntityTypeConfiguration<PageModule>
{
    public void Configure(EntityTypeBuilder<PageModule> builder)
    {
        builder.Property(m => m.PageKey)
            .HasMaxLength(100)
            .IsRequired();

        builder.Property(m => m.ModuleKey)
            .HasMaxLength(150)
            .IsRequired();

        builder.Property(m => m.ModuleType)
            .HasMaxLength(60)
            .IsRequired();

        builder.Property(m => m.Title)
            .HasMaxLength(200);

        builder.Property(m => m.Subtitle)
            .HasMaxLength(300);

        builder.Property(m => m.MediaUrl)
            .HasMaxLength(500);

        builder.HasIndex(m => new { m.PageKey, m.ModuleKey });
    }
}
