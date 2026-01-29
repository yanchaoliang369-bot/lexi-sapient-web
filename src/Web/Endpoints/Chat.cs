using Microsoft.AspNetCore.Http.HttpResults;
using myweb.Application.Common.Interfaces;
using myweb.Domain.Entities;

namespace myweb.Web.Endpoints;

public class Chat : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapPost(SendMessage);
    }

    public async Task<Ok<ChatResponse>> SendMessage(ChatRequest request, IApplicationDbContext context)
    {
        var sessionId = string.IsNullOrWhiteSpace(request.SessionId)
            ? Guid.NewGuid().ToString("N")
            : request.SessionId.Trim();

        var userMessage = new ChatMessage
        {
            SessionId = sessionId,
            SenderType = ChatSenderTypes.User,
            Message = request.Message,
            IsRead = false
        };

        context.ChatMessages.Add(userMessage);

        var response = ProcessChatMessage(request.Message);
        var botMessage = new ChatMessage
        {
            SessionId = sessionId,
            SenderType = ChatSenderTypes.Bot,
            Message = response.Message,
            IsRead = true
        };

        context.ChatMessages.Add(botMessage);
        await context.SaveChangesAsync(CancellationToken.None);

        response.SessionId = sessionId;
        return TypedResults.Ok(response);
    }

    private ChatResponse ProcessChatMessage(string message)
    {
        if (string.IsNullOrWhiteSpace(message))
        {
            return new ChatResponse
            {
                Message = "您好！我是Lexi Sapient的智能客服助手。我可以为您解答关于AI模型备案、合规咨询等方面的问题。请问有什么可以帮助您的吗？"
            };
        }

        var lowerMessage = message.ToLower();

        // 问候语
        var greetings = new[] { "你好", "您好", "hello", "hi", "在吗", "咨询" };
        if (greetings.Any(g => lowerMessage.Contains(g.ToLower())))
        {
            return new ChatResponse
            {
                Message = "您好！我是Lexi Sapient的智能客服，很高兴为您服务。我可以帮您解答关于AI模型备案、合规咨询等方面的问题。"
            };
        }

        // FAQ数据库
        var faqDatabase = new Dictionary<string, string>
        {
            { "备案", "AI模型备案是指根据国家相关法规要求，对生成式人工智能模型进行登记备案的过程。我们提供专业的备案服务，包括材料准备、申请提交、审核跟进等全流程服务。" },
            { "流程", "AI备案流程主要包括：1. 材料准备 2. 在线申请 3. 审核评估 4. 备案完成。整个流程通常需要15-30个工作日。" },
            { "费用", "我们的服务费用根据项目复杂程度而定，包括基础备案服务、合规咨询、风险评估等不同服务包。请联系我们的客服获取详细报价。" },
            { "时间", "AI模型备案通常需要15-30个工作日，具体时间取决于材料的完整性和审核进度。我们会全程跟踪并及时反馈进度。" },
            { "材料", "备案所需材料包括：企业资质证明、AI模型技术说明、数据安全评估报告、用户协议等。我们会协助您准备所有必需材料。" },
            { "要求", "AI备案的主要要求包括：模型符合国家相关法规、数据安全合规、用户隐私保护、内容审核机制等。" },
            { "服务", "我们提供AI模型备案、合规咨询、风险评估、培训服务等全方位服务。" },
            { "联系", "您可以通过以下方式联系我们：邮箱 IntelligenceDaily@163.com，电话 400-XXX-XXXX，或通过本聊天窗口咨询。" },
            { "公司", "Lexi Sapient（法科智情）是一家专注于人工智能模型备案与深度科技合规的专家型智库，致力于为企业提供专业的AI合规服务。" },
            { "价格", "我们的服务价格根据项目需求定制，包括基础服务包和高级服务包。请联系我们获取详细报价方案。" }
        };

        // 检查关键词匹配
        foreach (var (keyword, answer) in faqDatabase)
        {
            if (lowerMessage.Contains(keyword.ToLower()))
            {
                return new ChatResponse { Message = answer };
            }
        }

        // 默认回复
        return new ChatResponse
        {
            Message = "感谢您的咨询！关于您的问题，我建议您：\n1. 如需了解备案流程，请回复\"流程\"\n2. 如需了解服务费用，请回复\"费用\"\n3. 如需联系我们，请回复\"联系\"\n4. 如需了解更多服务，请回复\"服务\"\n\n您也可以直接联系我们的客服团队获取更详细的帮助。"
        };
    }
}

public class ChatRequest
{
    public string Message { get; set; } = string.Empty;

    public string? SessionId { get; set; }
}

public class ChatResponse
{
    public string Message { get; set; } = string.Empty;

    public string? SessionId { get; set; }
}

public static class ChatSenderTypes
{
    public const string User = "User";
    public const string Bot = "Bot";
    public const string Admin = "Admin";
}
