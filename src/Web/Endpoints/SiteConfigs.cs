using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace myweb.Web.Endpoints;

public class SiteConfigs : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet(GetAll).WithName("GetAllSiteConfigs");
        groupBuilder.MapGet(GetByKey, "{key}").WithName("GetSiteConfigByKey");
        groupBuilder.MapGet(GetByCategory, "category/{category}").WithName("GetSiteConfigsByCategory");
        groupBuilder.MapPost(Create).WithName("CreateSiteConfig").RequireAuthorization();
        groupBuilder.MapPut(Update, "{id}").WithName("UpdateSiteConfig").RequireAuthorization();
        groupBuilder.MapDelete(Delete, "{id}").WithName("DeleteSiteConfig").RequireAuthorization();
    }

    public async Task<Ok<List<SiteConfigDto>>> GetAll(IApplicationDbContext context)
    {
        var configs = await context.SiteConfigs
            .Where(c => c.IsActive)
            .OrderBy(c => c.Category)
            .ThenBy(c => c.Key)
            .Select(c => new SiteConfigDto
            {
                Id = c.Id,
                Key = c.Key,
                Value = c.Value,
                Description = c.Description,
                Category = c.Category,
                IsActive = c.IsActive
            })
            .ToListAsync();

        return TypedResults.Ok(configs);
    }

    public async Task<Results<Ok<SiteConfigDto>, NotFound>> GetByKey(IApplicationDbContext context, string key)
    {
        var config = await context.SiteConfigs
            .Where(c => c.Key == key && c.IsActive)
            .Select(c => new SiteConfigDto
            {
                Id = c.Id,
                Key = c.Key,
                Value = c.Value,
                Description = c.Description,
                Category = c.Category,
                IsActive = c.IsActive
            })
            .FirstOrDefaultAsync();

        if (config == null)
            return TypedResults.NotFound();

        return TypedResults.Ok(config);
    }

    public async Task<Ok<List<SiteConfigDto>>> GetByCategory(IApplicationDbContext context, string category)
    {
        var configs = await context.SiteConfigs
            .Where(c => c.Category == category && c.IsActive)
            .OrderBy(c => c.Key)
            .Select(c => new SiteConfigDto
            {
                Id = c.Id,
                Key = c.Key,
                Value = c.Value,
                Description = c.Description,
                Category = c.Category,
                IsActive = c.IsActive
            })
            .ToListAsync();

        return TypedResults.Ok(configs);
    }

    public async Task<Created<int>> Create(IApplicationDbContext context, CreateSiteConfigRequest request)
    {
        var config = new SiteConfig
        {
            Key = request.Key,
            Value = request.Value,
            Description = request.Description,
            Category = request.Category,
            IsActive = true
        };

        context.SiteConfigs.Add(config);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.Created($"/api/SiteConfigs/{config.Key}", config.Id);
    }

    public async Task<Results<NoContent, NotFound>> Update(IApplicationDbContext context, int id, UpdateSiteConfigRequest request)
    {
        var config = await context.SiteConfigs.FindAsync(id);
        if (config == null)
            return TypedResults.NotFound();

        config.Key = request.Key;
        config.Value = request.Value;
        config.Description = request.Description;
        config.Category = request.Category;
        config.IsActive = request.IsActive;

        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

    public async Task<Results<NoContent, NotFound>> Delete(IApplicationDbContext context, int id)
    {
        var config = await context.SiteConfigs.FindAsync(id);
        if (config == null)
            return TypedResults.NotFound();

        context.SiteConfigs.Remove(config);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }
}

public class SiteConfigDto
{
    public int Id { get; set; }
    public string Key { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Category { get; set; } = string.Empty;
    public bool IsActive { get; set; }
}

public class CreateSiteConfigRequest
{
    public string Key { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Category { get; set; } = "General";
}

public class UpdateSiteConfigRequest
{
    public string Key { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Category { get; set; } = "General";
    public bool IsActive { get; set; } = true;
}
