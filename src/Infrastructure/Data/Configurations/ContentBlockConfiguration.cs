using myweb.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace myweb.Infrastructure.Data.Configurations;

public class ContentBlockConfiguration : IEntityTypeConfiguration<ContentBlock>
{
    public void Configure(EntityTypeBuilder<ContentBlock> builder)
    {
        builder.Property(t => t.BlockKey)
            .HasMaxLength(50)
            .IsRequired();
            
        builder.Property(t => t.Name)
            .HasMaxLength(100)
            .IsRequired();
            
        builder.Property(t => t.BlockType)
            .HasMaxLength(50)
            .IsRequired();
            
        builder.Property(t => t.Title)
            .HasMaxLength(200);
            
        builder.Property(t => t.Description)
            .HasMaxLength(2000);
            
        builder.Property(t => t.IconClass)
            .HasMaxLength(100);
            
        builder.Property(t => t.ImageUrl)
            .HasMaxLength(500);
            
        builder.Property(t => t.Tags)
            .HasMaxLength(1000);
            
        builder.HasIndex(t => t.BlockKey)
            .IsUnique();
            
        builder.HasIndex(t => t.BlockType);
    }
}
