using myweb.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace myweb.Infrastructure.Data.Configurations;

public class SiteConfigConfiguration : IEntityTypeConfiguration<SiteConfig>
{
    public void Configure(EntityTypeBuilder<SiteConfig> builder)
    {
        builder.Property(t => t.Key)
            .HasMaxLength(100)
            .IsRequired();
            
        builder.Property(t => t.Value)
            .HasMaxLength(2000)
            .IsRequired();
            
        builder.Property(t => t.Category)
            .HasMaxLength(50)
            .IsRequired();
            
        builder.Property(t => t.Description)
            .HasMaxLength(500);
            
        builder.HasIndex(t => t.Key)
            .IsUnique();
            
        builder.HasIndex(t => t.Category);
    }
}
