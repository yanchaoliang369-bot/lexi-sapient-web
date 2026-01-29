using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;

namespace myweb.Web.Endpoints;

public class ChatMessages : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet("conversations", GetConversations).RequireAuthorization();
        groupBuilder.MapGet("conversations/{sessionId}", GetConversationMessages).RequireAuthorization();
        groupBuilder.MapPost("admin-reply", CreateAdminReply).RequireAuthorization();
        groupBuilder.MapPost("conversations/{sessionId}/mark-read", MarkConversationRead).RequireAuthorization();
    }

    public async Task<Ok<List<ChatConversationDto>>> GetConversations(IApplicationDbContext context)
    {
        var conversations = await context.ChatMessages
            .AsNoTracking()
            .GroupBy(m => m.SessionId)
            .Select(group => new ChatConversationDto
            {
                SessionId = group.Key,
                MessageCount = group.Count(),
                UnreadCount = group.Count(m => !m.IsRead && m.SenderType == ChatSenderTypes.User),
                LastMessageAt = group.Max(m => m.Created),
                LastMessage = group.OrderByDescending(m => m.Created).Select(m => m.Message).FirstOrDefault() ?? string.Empty,
                LastSenderType = group.OrderByDescending(m => m.Created).Select(m => m.SenderType).FirstOrDefault() ?? string.Empty
            })
            .OrderByDescending(c => c.LastMessageAt)
            .ToListAsync();

        return TypedResults.Ok(conversations);
    }

    public async Task<Ok<List<ChatMessageDto>>> GetConversationMessages(IApplicationDbContext context, string sessionId)
    {
        var messages = await context.ChatMessages
            .AsNoTracking()
            .Where(m => m.SessionId == sessionId)
            .OrderBy(m => m.Created)
            .Select(m => new ChatMessageDto
            {
                Id = m.Id,
                SessionId = m.SessionId,
                SenderType = m.SenderType,
                Message = m.Message,
                IsRead = m.IsRead,
                Created = m.Created
            })
            .ToListAsync();

        return TypedResults.Ok(messages);
    }

    public async Task<Created<ChatMessageDto>> CreateAdminReply(IApplicationDbContext context, CreateAdminReplyRequest request)
    {
        var message = new ChatMessage
        {
            SessionId = request.SessionId,
            SenderType = ChatSenderTypes.Admin,
            Message = request.Message,
            IsRead = true
        };

        context.ChatMessages.Add(message);
        await context.SaveChangesAsync(CancellationToken.None);

        var dto = new ChatMessageDto
        {
            Id = message.Id,
            SessionId = message.SessionId,
            SenderType = message.SenderType,
            Message = message.Message,
            IsRead = message.IsRead,
            Created = message.Created
        };

        return TypedResults.Created($"/api/ChatMessages/{message.Id}", dto);
    }

    public async Task<NoContent> MarkConversationRead(IApplicationDbContext context, string sessionId)
    {
        var messages = await context.ChatMessages
            .Where(m => m.SessionId == sessionId && m.SenderType == ChatSenderTypes.User && !m.IsRead)
            .ToListAsync();

        if (messages.Count == 0)
        {
            return TypedResults.NoContent();
        }

        foreach (var message in messages)
        {
            message.IsRead = true;
        }

        await context.SaveChangesAsync(CancellationToken.None);
        return TypedResults.NoContent();
    }
}

public class ChatConversationDto
{
    public string SessionId { get; set; } = string.Empty;
    public int MessageCount { get; set; }
    public int UnreadCount { get; set; }
    public DateTimeOffset LastMessageAt { get; set; }
    public string LastMessage { get; set; } = string.Empty;
    public string LastSenderType { get; set; } = string.Empty;
}

public class ChatMessageDto
{
    public int Id { get; set; }
    public string SessionId { get; set; } = string.Empty;
    public string SenderType { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public bool IsRead { get; set; }
    public DateTimeOffset Created { get; set; }
}

public class CreateAdminReplyRequest
{
    public string SessionId { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
}
