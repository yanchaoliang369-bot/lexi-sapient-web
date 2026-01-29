using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace myweb.Web.Endpoints;

public class ChatConfigs : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet(GetAll).WithName("GetAllChatConfigs");
        groupBuilder.MapGet(GetByType, "type/{configType}").WithName("GetChatConfigsByType");
        groupBuilder.MapGet(GetById, "{id:int}").WithName("GetChatConfigById");
        groupBuilder.MapPost(Create).WithName("CreateChatConfig").RequireAuthorization();
        groupBuilder.MapPut(Update, "{id}").WithName("UpdateChatConfig").RequireAuthorization();
        groupBuilder.MapDelete(Delete, "{id}").WithName("DeleteChatConfig").RequireAuthorization();
    }

    public async Task<Ok<List<ChatConfigDto>>> GetAll(IApplicationDbContext context)
    {
        var configs = await context.ChatConfigs
            .Where(c => c.IsActive)
            .OrderBy(c => c.ConfigType)
            .ThenBy(c => c.SortOrder)
            .Select(c => new ChatConfigDto
            {
                Id = c.Id,
                ConfigType = c.ConfigType,
                Keyword = c.Keyword,
                Question = c.Question,
                Answer = c.Answer,
                SortOrder = c.SortOrder,
                IsActive = c.IsActive
            })
            .ToListAsync();

        return TypedResults.Ok(configs);
    }

    public async Task<Ok<List<ChatConfigDto>>> GetByType(IApplicationDbContext context, string configType)
    {
        var configs = await context.ChatConfigs
            .Where(c => c.ConfigType == configType && c.IsActive)
            .OrderBy(c => c.SortOrder)
            .Select(c => new ChatConfigDto
            {
                Id = c.Id,
                ConfigType = c.ConfigType,
                Keyword = c.Keyword,
                Question = c.Question,
                Answer = c.Answer,
                SortOrder = c.SortOrder,
                IsActive = c.IsActive
            })
            .ToListAsync();

        return TypedResults.Ok(configs);
    }

    public async Task<Results<Ok<ChatConfigDto>, NotFound>> GetById(IApplicationDbContext context, int id)
    {
        var config = await context.ChatConfigs
            .Where(c => c.Id == id)
            .Select(c => new ChatConfigDto
            {
                Id = c.Id,
                ConfigType = c.ConfigType,
                Keyword = c.Keyword,
                Question = c.Question,
                Answer = c.Answer,
                SortOrder = c.SortOrder,
                IsActive = c.IsActive
            })
            .FirstOrDefaultAsync();

        if (config == null)
            return TypedResults.NotFound();

        return TypedResults.Ok(config);
    }

    public async Task<Created<int>> Create(IApplicationDbContext context, CreateChatConfigRequest request)
    {
        var config = new ChatConfig
        {
            ConfigType = request.ConfigType,
            Keyword = request.Keyword,
            Question = request.Question,
            Answer = request.Answer,
            SortOrder = request.SortOrder,
            IsActive = true
        };

        context.ChatConfigs.Add(config);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.Created($"/api/ChatConfigs/{config.Id}", config.Id);
    }

    public async Task<Results<NoContent, NotFound>> Update(IApplicationDbContext context, int id, UpdateChatConfigRequest request)
    {
        var config = await context.ChatConfigs.FindAsync(id);
        if (config == null)
            return TypedResults.NotFound();

        config.ConfigType = request.ConfigType;
        config.Keyword = request.Keyword;
        config.Question = request.Question;
        config.Answer = request.Answer;
        config.SortOrder = request.SortOrder;
        config.IsActive = request.IsActive;

        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }

    public async Task<Results<NoContent, NotFound>> Delete(IApplicationDbContext context, int id)
    {
        var config = await context.ChatConfigs.FindAsync(id);
        if (config == null)
            return TypedResults.NotFound();

        context.ChatConfigs.Remove(config);
        await context.SaveChangesAsync(CancellationToken.None);

        return TypedResults.NoContent();
    }
}

public class ChatConfigDto
{
    public int Id { get; set; }
    public string ConfigType { get; set; } = string.Empty;
    public string? Keyword { get; set; }
    public string? Question { get; set; }
    public string Answer { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; }
}

public class CreateChatConfigRequest
{
    public string ConfigType { get; set; } = string.Empty;
    public string? Keyword { get; set; }
    public string? Question { get; set; }
    public string Answer { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}

public class UpdateChatConfigRequest
{
    public string ConfigType { get; set; } = string.Empty;
    public string? Keyword { get; set; }
    public string? Question { get; set; }
    public string Answer { get; set; } = string.Empty;
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
