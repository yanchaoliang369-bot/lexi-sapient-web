using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using myweb.Domain.Entities;

namespace myweb.Infrastructure.Data.Configurations;

public class ChatMessageConfiguration : IEntityTypeConfiguration<ChatMessage>
{
    public void Configure(EntityTypeBuilder<ChatMessage> builder)
    {
        builder.Property(m => m.SessionId)
            .HasMaxLength(200)
            .IsRequired();

        builder.Property(m => m.SenderType)
            .HasMaxLength(50)
            .IsRequired();

        builder.Property(m => m.Message)
            .HasMaxLength(4000)
            .IsRequired();

        builder.HasIndex(m => m.SessionId);
    }
}
