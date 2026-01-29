namespace myweb.Domain.Entities;

/// <summary>
/// 网站配置实体
/// </summary>
public class SiteConfig : BaseAuditableEntity
{
    public string Key { get; set; } = string.Empty;
    
    public string Value { get; set; } = string.Empty;
    
    public string? Description { get; set; }
    
    public string Category { get; set; } = "General";
    
    public bool IsActive { get; set; } = true;
}
