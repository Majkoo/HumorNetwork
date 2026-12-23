using System.Text.Json;

// Check the actual deployment directory, including media excluded from source control.
if (args.Length != 1 || !Directory.Exists(args[0]))
{
    Console.Error.WriteLine("Pass the path to the Angular browser build directory.");
    return 1;
}

var root = Path.GetFullPath(args[0]);
var files = new DirectoryInfo(root).GetFiles("*", SearchOption.AllDirectories);
var bytes = files.Sum(file => file.Length);
Console.WriteLine($"{files.Length:N0} files, {bytes / 1_000_000.0:F2} MB");

try
{
    // https://learn.microsoft.com/azure/static-web-apps/quotas
    if (files.Length > 15_000 || bytes > 250_000_000)
        throw new InvalidDataException("This build exceeds the Static Web Apps Free single-environment budget.");

    var paths = files.Where(file => file.Length > 0)
        .Select(file => Path.GetRelativePath(root, file.FullName).Replace('\\', '/'))
        .ToHashSet(StringComparer.Ordinal);

    RequireFile("index.html");
    RequireFile("staticwebapp.config.json");
    CheckCatalog("images", "img-url");
    CheckCatalog("sounds", "sound-url");
    return 0;

    void RequireFile(string path)
    {
        if (!paths.Contains(path))
            throw new InvalidDataException($"Missing or empty file '{path}'. Check public/content before building.");
    }

    void CheckCatalog(string folder, string field)
    {
        var catalog = $"content/{folder}.json";
        RequireFile(catalog);
        using var data = JsonDocument.Parse(File.ReadAllText(Path.Combine(root, catalog)));
        var items = data.RootElement;
        if (items.ValueKind != JsonValueKind.Array || items.GetArrayLength() == 0)
            throw new InvalidDataException($"Expected a non-empty array in {catalog}.");

        foreach (var item in items.EnumerateArray())
        {
            if (item.ValueKind != JsonValueKind.Object || !item.TryGetProperty(field, out var url)
                || url.ValueKind != JsonValueKind.String || !url.GetString()!.StartsWith($"/{folder}/", StringComparison.Ordinal))
                throw new InvalidDataException($"Invalid {field} in {catalog}.");
            RequireFile($"content{url.GetString()}");
        }
        Console.WriteLine($"Verified {items.GetArrayLength()} {folder}.");
    }
}
catch (Exception error) when (error is InvalidDataException or IOException or JsonException)
{
    Console.Error.WriteLine(error.Message);
    return 1;
}
