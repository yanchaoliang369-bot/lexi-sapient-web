using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;

namespace myweb.Web.Endpoints;

public class PageModules : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet(GetAll).WithName("GetAllPageModules");
        groupBuilder.MapGet(GetByPage, "page/{pageKey}").WithName("GetPageModulesByPage");
        groupBuilder.MapGet(GetById, "{id:int}").WithName("GetPageModuleById");
        groupBuilder.MapPost(Create).WithName("CreatePageModule").RequireAuthorization();
        groupBuilder.MapPut(Update, "{id:int}").WithName("UpdatePageModule").RequireAuthorization();
        groupBuilder.MapDelete(Delete, "{id:int}").WithName("DeletePageModule").RequireAuthorization();
    }

    public async Task<Ok<List<PageModuleDto>>> GetAll(IApplicationDbContext context)
    {
        var modules = await context.PageModules
            .Where(m => m.IsActive)
            .OrderBy(m => m.PageKey)
            .ThenBy(m => m.SortOrder)
            .Select(m => new PageModuleDto
            {
                Id = m.Id,
                PageKey = m.PageKey,
                ModuleKey = m.ModuleKey,
                ModuleType = m.ModuleType,
                Title = m.Title,
                Subtitle = m.Subtitle,
                Body = m.Body,
                ItemsJson = m.ItemsJson,
                MediaUrl = m.MediaUrl,
                SortOrder = m.SortOrder,
                IsActive = m.IsActive
            })
            .ToListAsync();

        return TypedResults.Ok(modules);
    }

    public async Task<Ok<List<PageModuleDto>>> GetByPage(IApplicationDbContext context, string pageKey)
    {
        var modules = await context.PageModules
            .Where(m => m.PageKey == pageKey && m.IsActive)
            .OrderBy(m => m.SortOrder)
            .Select(m => new PageModuleDto
            {
                Id = m.Id,
                PageKey = m.PageKey,
                ModuleKey = m.ModuleKey,
                ModuleType = m.ModuleType,
                Title = m.Title,
                Subtitle = m.Subtitle,
                Body = m.Body,
                ItemsJson = m.ItemsJson,
                MediaUrl = m.MediaUrl,
                SortOrder = m.SortOrder,
                IsActive = m.IsActive
            })
            .ToListAsync();

        return TypedResults.Ok(modules);
    }

    public async Task<Results<Ok<PageModuleDto>, NotFound>> GetById(IApplicationDbContext context, int id)
    {
        var module = await context.PageModules
            .Where(m => m.Id == id)
            .Select(m => new PageModuleDto
            {
                Id = m.Id,
                PageKey = m.PageKey,
                ModuleKey = m.ModuleKey,
                ModuleType = m.ModuleType,
                Title = m.Title,
                Subtitle = m.Subtitle,
                Body = m.Body,
                ItemsJson = m.ItemsJson,
                MediaUrl = m.MediaUrl,
                SortOrder = m.SortOrder,
                IsActive = m.IsActive
            })
            .FirstOrDefaultAsync();

        if (module == null)
        {
            return TypedResults.NotFound();
        }

        return TypedResults.Ok(module);
    }

    public async Task<Created<int>> Create(IApplicationDbContext context, CreatePageModuleRequest request)
    {
        var module = new PageModule
        {
            PageKey = request.PageKey,
            ModuleKey = request.ModuleKey,
            ModuleType = request.ModuleType,
            Title = request.Title,
            Subtitle = request.Subtitle,
            Body = request.Body,
            ItemsJson = request.ItemsJson,
            MediaUrl = request.MediaUrl,
            SortOrder = request.SortOrder,
            IsActive = true
        };

        context.PageModules.Add(module);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.Created($"/api/PageModules/{module.Id}", module.Id);
    }

    public async Task<Results<NoContent, NotFound>> Update(IApplicationDbContext context, int id, UpdatePageModuleRequest request)
    {
        var module = await context.PageModules.FindAsync(id);
        if (module == null)
        {
            return TypedResults.NotFound();
        }

        module.PageKey = request.PageKey;
        module.ModuleKey = request.ModuleKey;
        module.ModuleType = request.ModuleType;
        module.Title = request.Title;
        module.Subtitle = request.Subtitle;
        module.Body = request.Body;
        module.ItemsJson = request.ItemsJson;
        module.MediaUrl = request.MediaUrl;
        module.SortOrder = request.SortOrder;
        module.IsActive = request.IsActive;

        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

    public async Task<Results<NoContent, NotFound>> Delete(IApplicationDbContext context, int id)
    {
        var module = await context.PageModules.FindAsync(id);
        if (module == null)
        {
            return TypedResults.NotFound();
        }

        context.PageModules.Remove(module);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

}

public class PageModuleDto
{
    public int Id { get; set; }
    public string PageKey { get; set; } = string.Empty;
    public string ModuleKey { get; set; } = string.Empty;
    public string ModuleType { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Subtitle { get; set; }
    public string? Body { get; set; }
    public string? ItemsJson { get; set; }
    public string? MediaUrl { get; set; }
    public int SortOrder { get; set; }
    public bool IsActive { get; set; }
}

public class CreatePageModuleRequest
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
}

public class UpdatePageModuleRequest : CreatePageModuleRequest
{
    public bool IsActive { get; set; } = true;
}
