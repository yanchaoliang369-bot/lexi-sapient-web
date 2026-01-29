using System.Reflection;
using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;
using myweb.Infrastructure.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace myweb.Infrastructure.Data;

public class ApplicationDbContext : IdentityDbContext<ApplicationUser>, IApplicationDbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public DbSet<TodoList> TodoLists => Set<TodoList>();

    public DbSet<TodoItem> TodoItems => Set<TodoItem>();
    
    public DbSet<SiteConfig> SiteConfigs => Set<SiteConfig>();
    
    public DbSet<PageContent> PageContents => Set<PageContent>();
    
    public DbSet<ChatConfig> ChatConfigs => Set<ChatConfig>();

    public DbSet<ChatMessage> ChatMessages => Set<ChatMessage>();
    
    public DbSet<ContentBlock> ContentBlocks => Set<ContentBlock>();

    public DbSet<PageModule> PageModules => Set<PageModule>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        builder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());
    }
}
