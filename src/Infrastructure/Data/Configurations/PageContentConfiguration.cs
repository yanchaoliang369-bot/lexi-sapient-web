using myweb.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace myweb.Infrastructure.Data.Configurations;

public class PageContentConfiguration : IEntityTypeConfiguration<PageContent>
{
    public void Configure(EntityTypeBuilder<PageContent> builder)
    {
        builder.Property(t => t.PageKey)
            .HasMaxLength(50)
            .IsRequired();
            
        builder.Property(t => t.SectionKey)
            .HasMaxLength(50)
            .IsRequired();
            
        builder.Property(t => t.Title)
            .HasMaxLength(200);
            
        builder.Property(t => t.Subtitle)
            .HasMaxLength(500);
            
        builder.Property(t => t.Content)
            .HasMaxLength(10000);
            
        builder.Property(t => t.ImageUrl)
            .HasMaxLength(500);
            
        builder.Property(t => t.IconClass)
            .HasMaxLength(100);
            
        builder.Property(t => t.LinkUrl)
            .HasMaxLength(500);
            
        builder.Property(t => t.LinkText)
            .HasMaxLength(100);
            
        builder.HasIndex(t => new { t.PageKey, t.SectionKey });
    }
}
