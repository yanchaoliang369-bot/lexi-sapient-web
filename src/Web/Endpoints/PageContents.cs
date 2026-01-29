using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace myweb.Web.Endpoints;

public class PageContents : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet(GetAll).WithName("GetAllPageContents");
        groupBuilder.MapGet(GetByPage, "page/{pageKey}").WithName("GetPageContentsByPage");
        groupBuilder.MapGet(GetByPageAndSection, "page/{pageKey}/section/{sectionKey}").WithName("GetPageContentsByPageAndSection");
        groupBuilder.MapGet(GetById, "{id:int}").WithName("GetPageContentById");
        groupBuilder.MapPost(Create).WithName("CreatePageContent").RequireAuthorization();
        groupBuilder.MapPut(Update, "{id}").WithName("UpdatePageContent").RequireAuthorization();
        groupBuilder.MapDelete(Delete, "{id}").WithName("DeletePageContent").RequireAuthorization();
    }

    public async Task<Ok<List<PageContentDto>>> GetAll(IApplicationDbContext context)
    {
        var contents = await context.PageContents
            .Where(c => c.IsActive)
            .OrderBy(c => c.PageKey)
            .ThenBy(c => c.SortOrder)
            .Select(c => MapToDto(c))
            .ToListAsync();

        return TypedResults.Ok(contents);
    }

    public async Task<Ok<List<PageContentDto>>> GetByPage(IApplicationDbContext context, string pageKey)
    {
        var contents = await context.PageContents
            .Where(c => c.PageKey == pageKey && c.IsActive)
            .OrderBy(c => c.SortOrder)
            .Select(c => MapToDto(c))
            .ToListAsync();

        return TypedResults.Ok(contents);
    }

    public async Task<Ok<List<PageContentDto>>> GetByPageAndSection(IApplicationDbContext context, string pageKey, string sectionKey)
    {
        var contents = await context.PageContents
            .Where(c => c.PageKey == pageKey && c.SectionKey == sectionKey && c.IsActive)
            .OrderBy(c => c.SortOrder)
            .Select(c => MapToDto(c))
            .ToListAsync();

        return TypedResults.Ok(contents);
    }

    public async Task<Results<Ok<PageContentDto>, NotFound>> GetById(IApplicationDbContext context, int id)
    {
        var content = await context.PageContents
            .Where(c => c.Id == id)
            .Select(c => MapToDto(c))
            .FirstOrDefaultAsync();

        if (content == null)
            return TypedResults.NotFound();

        return TypedResults.Ok(content);
    }

    public async Task<Created<int>> Create(IApplicationDbContext context, CreatePageContentRequest request)
    {
        var content = new PageContent
        {
            PageKey = request.PageKey,
            SectionKey = request.SectionKey,
            Title = request.Title,
            Subtitle = request.Subtitle,
            Content = request.Content,
            ImageUrl = request.ImageUrl,
            IconClass = request.IconClass,
            LinkUrl = request.LinkUrl,
            LinkText = request.LinkText,
            SortOrder = request.SortOrder,
            MetaData = request.MetaData,
            IsActive = true
        };

        context.PageContents.Add(content);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.Created($"/api/PageContents/{content.Id}", content.Id);
    }

    public async Task<Results<NoContent, NotFound>> Update(IApplicationDbContext context, int id, UpdatePageContentRequest request)
    {
        var content = await context.PageContents.FindAsync(id);
        if (content == null)
            return TypedResults.NotFound();

        content.PageKey = request.PageKey;
        content.SectionKey = request.SectionKey;
        content.Title = request.Title;
        content.Subtitle = request.Subtitle;
        content.Content = request.Content;
        content.ImageUrl = request.ImageUrl;
        content.IconClass = request.IconClass;
        content.LinkUrl = request.LinkUrl;
        content.LinkText = request.LinkText;
        content.SortOrder = request.SortOrder;
        content.MetaData = request.MetaData;
        content.IsActive = request.IsActive;

        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

    public async Task<Results<NoContent, NotFound>> Delete(IApplicationDbContext context, int id)
    {
        var content = await context.PageContents.FindAsync(id);
        if (content == null)
            return TypedResults.NotFound();

        context.PageContents.Remove(content);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

    private static PageContentDto MapToDto(PageContent c) => new()
    {
        Id = c.Id,
        PageKey = c.PageKey,
        SectionKey = c.SectionKey,
        Title = c.Title,
        Subtitle = c.Subtitle,
        Content = c.Content,
        ImageUrl = c.ImageUrl,
        IconClass = c.IconClass,
        LinkUrl = c.LinkUrl,
        LinkText = c.LinkText,
        SortOrder = c.SortOrder,
        MetaData = c.MetaData,
        IsActive = c.IsActive
    };
}

public class PageContentDto
{
    public int Id { get; set; }
    public string PageKey { get; set; } = string.Empty;
    public string SectionKey { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Subtitle { get; set; }
    public string? Content { get; set; }
    public string? ImageUrl { get; set; }
    public string? IconClass { get; set; }
    public string? LinkUrl { get; set; }
    public string? LinkText { get; set; }
    public int SortOrder { get; set; }
    public string? MetaData { get; set; }
    public bool IsActive { get; set; }
}

public class CreatePageContentRequest
{
    public string PageKey { get; set; } = string.Empty;
    public string SectionKey { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Subtitle { get; set; }
    public string? Content { get; set; }
    public string? ImageUrl { get; set; }
    public string? IconClass { get; set; }
    public string? LinkUrl { get; set; }
    public string? LinkText { get; set; }
    public int SortOrder { get; set; }
    public string? MetaData { get; set; }
}

public class UpdatePageContentRequest
{
    public string PageKey { get; set; } = string.Empty;
    public string SectionKey { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Subtitle { get; set; }
    public string? Content { get; set; }
    public string? ImageUrl { get; set; }
    public string? IconClass { get; set; }
    public string? LinkUrl { get; set; }
    public string? LinkText { get; set; }
    public int SortOrder { get; set; }
    public string? MetaData { get; set; }
    public bool IsActive { get; set; } = true;
}
