using System.Text.Json;

if (args is ["--import"])
    return await Import.Run("../HumorNetwork.client/public");

var builder = WebApplication.CreateBuilder(args);
var root = Path.Combine(builder.Environment.ContentRootPath, "wwwroot");
foreach (var folder in new[] { "images", "sounds" })
    Directory.CreateDirectory(Path.Combine(root, folder));
builder.WebHost.UseWebRoot(root);
builder.Services.AddCors(options => options.AddDefaultPolicy(policy => policy
    .SetIsOriginAllowed(origin => Uri.TryCreate(origin, UriKind.Absolute, out var uri)
        && uri.IsLoopback && uri.Scheme is "http" or "https")
    .WithMethods("GET", "HEAD").AllowAnyHeader().WithExposedHeaders("Content-Range", "Accept-Ranges")));

var app = builder.Build();
app.UseCors();
app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = ctx => ctx.Context.Response.Headers.CacheControl = "public, max-age=86400"
});

var metadata = Path.Combine(builder.Environment.ContentRootPath, "vendors.json");
var vendors = File.Exists(metadata)
    ? JsonSerializer.Deserialize<Dictionary<int, string?>>(File.ReadAllText(metadata))!
    : [];

IEnumerable<object> Catalog(string folder, string field, string[] extensions)
{
    foreach (var path in Directory.EnumerateFiles(Path.Combine(root, folder)).Order(StringComparer.Ordinal))
    {
        if (!extensions.Contains(Path.GetExtension(path), StringComparer.OrdinalIgnoreCase)) continue;
        var name = Path.GetFileNameWithoutExtension(path);
        var numeric = int.TryParse(name.Split('-')[0], out var id);
        var entry = new Dictionary<string, object?>
        {
            ["id"] = numeric ? id : name,
            [field] = $"/{folder}/{Uri.EscapeDataString(Path.GetFileName(path))}"
        };
        if (folder == "images" && numeric && vendors.TryGetValue(id, out var vendor))
            entry["vendor-url"] = vendor;
        if (folder == "sounds") entry["name"] = name;
        yield return entry;
    }
}

app.MapGet("/images.json", () => Catalog("images", "img-url", [".jpg", ".jpeg", ".gif", ".png", ".webp"]));
app.MapGet("/sounds.json", () => Catalog("sounds", "sound-url", [".mp3", ".wav", ".ogg"]));
app.MapGet("/", () => new { images = "/images.json", sounds = "/sounds.json" });
app.Run();
return 0;
