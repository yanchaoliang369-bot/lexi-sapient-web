using System.IO;
using myweb.Infrastructure.Data;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

// 端口由 ASPNETCORE_URLS 或 launchSettings 控制，部署时用 start.sh 设置 0.0.0.0:3000

// Add services to the container.
builder.AddKeyVaultIfConfigured();
builder.AddApplicationServices();
builder.AddInfrastructureServices();
builder.AddWebServices();

var app = builder.Build();

// Configure the HTTP request pipeline.
// Initialize database in both development and production
try
{
    await app.InitialiseDatabaseAsync();
}
catch (Exception ex)
{
    // Log error but continue - database might already exist
    var logger = app.Services.GetRequiredService<ILogger<Program>>();
    logger.LogWarning(ex, "Database initialization failed, continuing anyway.");
}

if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHealthChecks("/health");

// Disable HTTPS redirection for public IP access
// app.UseHttpsRedirection();

var distPath = Path.Combine(app.Environment.ContentRootPath, "ClientApp", "dist");
if (app.Environment.IsDevelopment() && Directory.Exists(distPath))
{
    app.UseStaticFiles(new StaticFileOptions
    {
        FileProvider = new PhysicalFileProvider(distPath),
        RequestPath = ""
    });
    app.UseSwaggerUi(settings =>
    {
        settings.Path = "/api";
        settings.DocumentPath = "/api/specification.json";
    });
    app.MapRazorPages();
    app.MapFallbackToFile("index.html", new StaticFileOptions { FileProvider = new PhysicalFileProvider(distPath) });
}
else
{
    app.UseStaticFiles();
    app.UseSwaggerUi(settings =>
    {
        settings.Path = "/api";
        settings.DocumentPath = "/api/specification.json";
    });
    app.MapRazorPages();
    app.MapFallbackToFile("index.html");
}

app.UseExceptionHandler(options => { });


app.MapEndpoints();

app.Run();

public partial class Program { }
