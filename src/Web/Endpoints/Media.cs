using Microsoft.AspNetCore.Http.HttpResults;

namespace myweb.Web.Endpoints;

public class Media : EndpointGroupBase
{
    private static readonly string UploadRoot = Path.Combine("wwwroot", "uploads");

    public override void Map(RouteGroupBuilder groupBuilder)
    {
        groupBuilder.MapGet("list", ListMedia).RequireAuthorization();
        groupBuilder.MapPost("upload", UploadMedia).RequireAuthorization();
        groupBuilder.MapDelete("{fileName}", DeleteMedia).RequireAuthorization();
    }

    public Task<Ok<List<MediaItemDto>>> ListMedia()
    {
        Directory.CreateDirectory(UploadRoot);

        var items = Directory.GetFiles(UploadRoot)
            .Select(filePath =>
            {
                var fileInfo = new FileInfo(filePath);
                return new MediaItemDto
                {
                    FileName = fileInfo.Name,
                    Url = $"/uploads/{fileInfo.Name}",
                    Size = fileInfo.Length,
                    LastModified = fileInfo.LastWriteTimeUtc
                };
            })
            .OrderByDescending(item => item.LastModified)
            .ToList();

        return Task.FromResult(TypedResults.Ok(items));
    }

    public async Task<Results<Ok<MediaItemDto>, BadRequest<string>>> UploadMedia(IFormFile file)
    {
        if (file == null || file.Length == 0)
        {
            return TypedResults.BadRequest("File is required.");
        }

        if (file.Length > 10 * 1024 * 1024)
        {
            return TypedResults.BadRequest("File too large (max 10MB).");
        }

        Directory.CreateDirectory(UploadRoot);

        var safeName = $"{Path.GetFileNameWithoutExtension(file.FileName)}-{Guid.NewGuid():N}{Path.GetExtension(file.FileName)}";
        safeName = safeName.Replace(" ", "_");
        var targetPath = Path.Combine(UploadRoot, safeName);

        await using var stream = new FileStream(targetPath, FileMode.CreateNew);
        await file.CopyToAsync(stream);

        var fileInfo = new FileInfo(targetPath);
        var item = new MediaItemDto
        {
            FileName = fileInfo.Name,
            Url = $"/uploads/{fileInfo.Name}",
            Size = fileInfo.Length,
            LastModified = fileInfo.LastWriteTimeUtc
        };

        return TypedResults.Ok(item);
    }

    public Task<Results<NoContent, NotFound>> DeleteMedia(string fileName)
    {
        var targetPath = Path.Combine(UploadRoot, fileName);
        if (!File.Exists(targetPath))
        {
            return Task.FromResult<Results<NoContent, NotFound>>(TypedResults.NotFound());
        }

        File.Delete(targetPath);
        return Task.FromResult<Results<NoContent, NotFound>>(TypedResults.NoContent());
    }
}

public class MediaItemDto
{
    public string FileName { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
    public long Size { get; set; }
    public DateTime LastModified { get; set; }
}
