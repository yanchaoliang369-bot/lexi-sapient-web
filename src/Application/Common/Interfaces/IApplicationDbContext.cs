using myweb.Domain.Entities;

namespace myweb.Application.Common.Interfaces;

public interface IApplicationDbContext
{
    DbSet<TodoList> TodoLists { get; }

    DbSet<TodoItem> TodoItems { get; }
    
    DbSet<SiteConfig> SiteConfigs { get; }
    
    DbSet<PageContent> PageContents { get; }
    
    DbSet<ChatConfig> ChatConfigs { get; }
    DbSet<ChatMessage> ChatMessages { get; }
    
    DbSet<ContentBlock> ContentBlocks { get; }
    
    DbSet<PageModule> PageModules { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken);
}
