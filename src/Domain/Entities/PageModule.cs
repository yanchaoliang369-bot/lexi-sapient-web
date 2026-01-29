using myweb.Domain.Common;

namespace myweb.Domain.Entities;

public class PageModule : BaseAuditableEntity
{
    public string PageKey { get; set; } = string.Empty;

    public string ModuleKey { get; set; } = string.Empty;

    public string ModuleType { get; set; } = string.Empty;

    public string? Title { get; set; }

    public string? Subtitle { get; set; }

    public string? Body { get; set; }

    public string? ItemsJson { get; set; }

    public string? MediaUrl { get; set; }

    public int SortOrder { get; set; }

    public bool IsActive { get; set; } = true;
}
