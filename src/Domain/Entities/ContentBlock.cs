namespace myweb.Domain.Entities;

/// <summary>
/// 内容区块实体 - 用于管理可重用的内容区块
/// </summary>
public class ContentBlock : BaseAuditableEntity
{
    /// <summary>
    /// 区块标识符
    /// </summary>
    public string BlockKey { get; set; } = string.Empty;
    
    /// <summary>
    /// 区块名称
    /// </summary>
    public string Name { get; set; } = string.Empty;
    
    /// <summary>
    /// 区块类型（Service, Advantage, Solution, Industry, Process, Metric）
    /// </summary>
    public string BlockType { get; set; } = string.Empty;
    
    /// <summary>
    /// 标题
    /// </summary>
    public string? Title { get; set; }
    
    /// <summary>
    /// 描述
    /// </summary>
    public string? Description { get; set; }
    
    /// <summary>
    /// 图标类名
    /// </summary>
    public string? IconClass { get; set; }
    
    /// <summary>
    /// 图片 URL
    /// </summary>
    public string? ImageUrl { get; set; }
    
    /// <summary>
    /// 标签（JSON 数组格式）
    /// </summary>
    public string? Tags { get; set; }
    
    /// <summary>
    /// 额外数据（JSON 格式）
    /// </summary>
    public string? MetaData { get; set; }
    
    /// <summary>
    /// 排序顺序
    /// </summary>
    public int SortOrder { get; set; }
    
    /// <summary>
    /// 是否启用
    /// </summary>
    public bool IsActive { get; set; } = true;
}
