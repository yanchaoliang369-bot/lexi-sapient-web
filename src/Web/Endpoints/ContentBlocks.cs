using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace myweb.Web.Endpoints;

public class ContentBlocks : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet(GetAll).WithName("GetAllContentBlocks");
        groupBuilder.MapGet(GetByType, "type/{blockType}").WithName("GetContentBlocksByType");
        groupBuilder.MapGet(GetByKey, "key/{blockKey}").WithName("GetContentBlockByKey");
        groupBuilder.MapGet(GetById, "{id:int}").WithName("GetContentBlockById");
        groupBuilder.MapPost(Create).WithName("CreateContentBlock").RequireAuthorization();
        groupBuilder.MapPut(Update, "{id}").WithName("UpdateContentBlock").RequireAuthorization();
        groupBuilder.MapDelete(Delete, "{id}").WithName("DeleteContentBlock").RequireAuthorization();
    }

    public async Task<Ok<List<ContentBlockDto>>> GetAll(IApplicationDbContext context)
    {
        var blocks = await context.ContentBlocks
            .Where(b => b.IsActive)
            .OrderBy(b => b.BlockType)
            .ThenBy(b => b.SortOrder)
            .Select(b => MapToDto(b))
            .ToListAsync();

        return TypedResults.Ok(blocks);
    }

    public async Task<Ok<List<ContentBlockDto>>> GetByType(IApplicationDbContext context, string blockType)
    {
        var blocks = await context.ContentBlocks
            .Where(b => b.BlockType == blockType && b.IsActive)
            .OrderBy(b => b.SortOrder)
            .Select(b => MapToDto(b))
            .ToListAsync();

        return TypedResults.Ok(blocks);
    }

    public async Task<Results<Ok<ContentBlockDto>, NotFound>> GetByKey(IApplicationDbContext context, string blockKey)
    {
        var block = await context.ContentBlocks
            .Where(b => b.BlockKey == blockKey && b.IsActive)
            .Select(b => MapToDto(b))
            .FirstOrDefaultAsync();

        if (block == null)
            return TypedResults.NotFound();

        return TypedResults.Ok(block);
    }

    public async Task<Results<Ok<ContentBlockDto>, NotFound>> GetById(IApplicationDbContext context, int id)
    {
        var block = await context.ContentBlocks
            .Where(b => b.Id == id)
            .Select(b => MapToDto(b))
            .FirstOrDefaultAsync();

        if (block == null)
            return TypedResults.NotFound();

        return TypedResults.Ok(block);
    }

    public async Task<Created<int>> Create(IApplicationDbContext context, CreateContentBlockRequest request)
    {
        var block = new ContentBlock
        {
            BlockKey = request.BlockKey,
            Name = request.Name,
            BlockType = request.BlockType,
            Title = request.Title,
            Description = request.Description,
            IconClass = request.IconClass,
            ImageUrl = request.ImageUrl,
            Tags = request.Tags,
            MetaData = request.MetaData,
            SortOrder = request.SortOrder,
            IsActive = true
        };

        context.ContentBlocks.Add(block);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.Created($"/api/ContentBlocks/{block.Id}", block.Id);
    }

    public async Task<Results<NoContent, NotFound>> Update(IApplicationDbContext context, int id, UpdateContentBlockRequest request)
    {
        var block = await context.ContentBlocks.FindAsync(id);
        if (block == null)
            return TypedResults.NotFound();

        block.BlockKey = request.BlockKey;
        block.Name = request.Name;
        block.BlockType = request.BlockType;
        block.Title = request.Title;
        block.Description = request.Description;
        block.IconClass = request.IconClass;
        block.ImageUrl = request.ImageUrl;
        block.Tags = request.Tags;
        block.MetaData = request.MetaData;
        block.SortOrder = request.SortOrder;
        block.IsActive = request.IsActive;

        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

    public async Task<Results<NoContent, NotFound>> Delete(IApplicationDbContext context, int id)
    {
        var block = await context.ContentBlocks.FindAsync(id);
        if (block == null)
            return TypedResults.NotFound();

        context.ContentBlocks.Remove(block);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

    private static ContentBlockDto MapToDto(ContentBlock b) => new()
    {
        Id = b.Id,
        BlockKey = b.BlockKey,
        Name = b.Name,
        BlockType = b.BlockType,
        Title = b.Title,
        Description = b.Description,
        IconClass = b.IconClass,
        ImageUrl = b.ImageUrl,
        Tags = b.Tags,
        MetaData = b.MetaData,
        SortOrder = b.SortOrder,
        IsActive = b.IsActive
    };
}

public class ContentBlockDto
{
    public int Id { get; set; }
    public string BlockKey { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string BlockType { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? IconClass { get; set; }
    public string? ImageUrl { get; set; }
    public string? Tags { get; set; }
    public string? MetaData { get; set; }
    public int SortOrder { get; set; }
    public bool IsActive { get; set; }
}

public class CreateContentBlockRequest
{
    public string BlockKey { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string BlockType { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? IconClass { get; set; }
    public string? ImageUrl { get; set; }
    public string? Tags { get; set; }
    public string? MetaData { get; set; }
    public int SortOrder { get; set; }
}

public class UpdateContentBlockRequest
{
    public string BlockKey { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string BlockType { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? IconClass { get; set; }
    public string? ImageUrl { get; set; }
    public string? Tags { get; set; }
    public string? MetaData { get; set; }
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
