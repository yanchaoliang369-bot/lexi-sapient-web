using myweb.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace myweb.Infrastructure.Data.Configurations;

public class ChatConfigConfiguration : IEntityTypeConfiguration<ChatConfig>
{
    public void Configure(EntityTypeBuilder<ChatConfig> builder)
    {
        builder.Property(t => t.ConfigType)
            .HasMaxLength(50)
            .IsRequired();
            
        builder.Property(t => t.Keyword)
            .HasMaxLength(100);
            
        builder.Property(t => t.Question)
            .HasMaxLength(500);
            
        builder.Property(t => t.Answer)
            .HasMaxLength(2000)
            .IsRequired();
            
        builder.HasIndex(t => t.ConfigType);
        builder.HasIndex(t => t.Keyword);
    }
}
