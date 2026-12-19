var builder = WebApplication.CreateBuilder(args);

var root = Path.Combine(builder.Environment.ContentRootPath, "wwwroot");
foreach (var folder in new[] { "images", "sounds" })
    Directory.CreateDirectory(Path.Combine(root, folder));

builder.WebHost.UseWebRoot(root);

builder.Services.AddCors(options => options.AddDefaultPolicy(policy => policy
    .SetIsOriginAllowed(origin => Uri.TryCreate(origin, UriKind.Absolute, out var uri) && uri.IsLoopback && uri.Scheme is "http" or "https")
    .WithMethods("GET", "HEAD").AllowAnyHeader().WithExposedHeaders("Content-Range", "Accept-Ranges")));

var app = builder.Build();
app.UseCors();
app.UseStaticFiles(
    new StaticFileOptions 
    { 
        OnPrepareResponse = ctx => ctx.Context.Response.Headers.CacheControl = "public, max-age=86400" 
    });


app.MapGet("/", () => new { images = "/images.json", sounds = "/sounds.json" });
app.Run();
return 0;
