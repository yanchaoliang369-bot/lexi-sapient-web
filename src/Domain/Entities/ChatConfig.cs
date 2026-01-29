namespace myweb.Domain.Entities;

/// <summary>
/// 聊天配置实体 - 用于管理聊天机器人的配置
/// </summary>
public class ChatConfig : BaseAuditableEntity
{
    /// <summary>
    /// 配置类型（FAQ, Greeting, QuickQuestion, DefaultReply）
    /// </summary>
    public string ConfigType { get; set; } = string.Empty;
    
    /// <summary>
    /// 关键词（用于 FAQ 匹配）
    /// </summary>
    public string? Keyword { get; set; }
    
    /// <summary>
    /// 问题文本
    /// </summary>
    public string? Question { get; set; }
    
    /// <summary>
    /// 回答文本
    /// </summary>
    public string Answer { get; set; } = string.Empty;
    
    /// <summary>
    /// 排序顺序
    /// </summary>
    public int SortOrder { get; set; }
    
    /// <summary>
    /// 是否启用
    /// </summary>
    public bool IsActive { get; set; } = true;
}
