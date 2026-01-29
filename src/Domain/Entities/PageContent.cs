namespace myweb.Domain.Entities;

/// <summary>
/// 页面内容实体 - 用于管理网站各页面的内容
/// </summary>
public class PageContent : BaseAuditableEntity
{
    /// <summary>
    /// 页面标识符（如 home, services, advantages, contact）
    /// </summary>
    public string PageKey { get; set; } = string.Empty;
    
    /// <summary>
    /// 内容区块标识符（如 hero, about, footer）
    /// </summary>
    public string SectionKey { get; set; } = string.Empty;
    
    /// <summary>
    /// 内容标题
    /// </summary>
    public string? Title { get; set; }
    
    /// <summary>
    /// 内容副标题
    /// </summary>
    public string? Subtitle { get; set; }
    
    /// <summary>
    /// 内容正文（支持 HTML）
    /// </summary>
    public string? Content { get; set; }
    
    /// <summary>
    /// 图片 URL
    /// </summary>
    public string? ImageUrl { get; set; }
    
    /// <summary>
    /// 图标类名（如 bi-shield-check）
    /// </summary>
    public string? IconClass { get; set; }
    
    /// <summary>
    /// 链接 URL
    /// </summary>
    public string? LinkUrl { get; set; }
    
    /// <summary>
    /// 链接文本
    /// </summary>
    public string? LinkText { get; set; }
    
    /// <summary>
    /// 排序顺序
    /// </summary>
    public int SortOrder { get; set; }
    
    /// <summary>
    /// 是否启用
    /// </summary>
    public bool IsActive { get; set; } = true;
    
    /// <summary>
    /// 额外的 JSON 数据（用于存储复杂结构）
    /// </summary>
    public string? MetaData { get; set; }
}
