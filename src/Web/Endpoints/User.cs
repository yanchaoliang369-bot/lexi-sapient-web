using Microsoft.AspNetCore.Http.HttpResults;

namespace myweb.Web.Endpoints;

public class User : EndpointGroupBase
{
    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet(GetCurrentUser).WithName("GetCurrentUser");
    }

    public Task<Ok<UserInfo>> GetCurrentUser(HttpContext httpContext)
    {
        var user = httpContext.User;
        var userInfo = new UserInfo
        {
            IsAuthenticated = user.Identity?.IsAuthenticated ?? false,
            UserName = user.Identity?.Name ?? string.Empty,
            Email = user.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value ?? string.Empty
        };

        return Task.FromResult(TypedResults.Ok(userInfo));
    }
}

public class UserInfo
{
    public bool IsAuthenticated { get; set; }
    public string UserName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
}
