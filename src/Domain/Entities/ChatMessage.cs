using myweb.Domain.Common;

namespace myweb.Domain.Entities;

public class ChatMessage : BaseAuditableEntity
{
    public string SessionId { get; set; } = string.Empty;

    public string SenderType { get; set; } = string.Empty;

    public string Message { get; set; } = string.Empty;

    public bool IsRead { get; set; }
}
