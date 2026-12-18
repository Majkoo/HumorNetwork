using System.Text.Json;
using System.Text.Json.Serialization;

internal record Pin(int Id, [property:JsonPropertyName("img-url")] string? Image,
    [property:JsonPropertyName("vendor-url")] string? Vendor);

internal static class Import
{
    internal static Pin[] Read(string path) =>
        JsonSerializer.Deserialize<Pin[]>(File.ReadAllText(path), JsonSerializerOptions.Web)!;

    internal static async Task<int> Run(string source)
    {
        Directory.CreateDirectory("wwwroot/images");
        Directory.CreateDirectory("wwwroot/sounds");
        foreach (var file in Directory.EnumerateFiles(Path.Combine(source, "sounds"), "*.mp3"))
        {
            var target = Path.Combine("wwwroot/sounds", Path.GetFileName(file));
            if (!File.Exists(target)) File.Copy(file, target);
        }

        using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(20) };
        var failed = 0;
        var done = 0;
        var previews = JsonSerializer.Deserialize<Dictionary<int, string>>(File.ReadAllText("pin-previews.json"))!;
        var pins = Read(Path.Combine(source, "images.json"))
            .Select(p => p with { Image = p.Image?.Replace(" ", "") ?? previews.GetValueOrDefault(p.Id) }).ToArray();
        File.WriteAllText("vendors.json", JsonSerializer.Serialize(pins.ToDictionary(p => p.Id, p => p.Vendor)));
        await Parallel.ForEachAsync(pins, new ParallelOptions { MaxDegreeOfParallelism = 8 }, async (pin, ct) =>
        {
            if (string.IsNullOrWhiteSpace(pin.Image)) return;
            var url = new Uri(pin.Image);
            if (url.Scheme != "https" || url.Host != "i.pinimg.com") throw new InvalidDataException(url.Host);
            var ext = Path.GetExtension(url.AbsolutePath);
            if (ext is not (".gif" or ".jpg")) throw new InvalidDataException(ext);
            var target = $"wwwroot/images/{pin.Id}{ext}";
            if (File.Exists(target)) return;
            for (int attempt = 1; ; attempt++)
            {
                try
                {
                    var bytes = await client.GetByteArrayAsync(url, ct);
                    if (bytes.Length < 10 || !(ext == ".gif" ? bytes.AsSpan().StartsWith("GIF8"u8)
                        : bytes[0] == 255 && bytes[1] == 216))
                        throw new InvalidDataException("Unexpected file format");
                    await File.WriteAllBytesAsync(target + ".part", bytes, ct);
                    File.Move(target + ".part", target);
                    if (Interlocked.Increment(ref done) % 200 == 0) Console.WriteLine($"Downloaded {done}");
                    return;
                }
                catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or InvalidDataException)
                {
                    if (attempt >= 3 || ex is HttpRequestException { StatusCode: System.Net.HttpStatusCode.NotFound })
                    {
                        Console.Error.WriteLine($"{pin.Id}: {ex.Message}");
                        Interlocked.Increment(ref failed);
                        return;
                    }
                    await Task.Delay(500 * attempt, ct);
                }
            }
        });
        Console.WriteLine($"Downloaded: {done}, failed: {failed}, missing URLs: {pins.Count(p => string.IsNullOrWhiteSpace(p.Image))}");
        return failed > 0 ? 1 : 0;
    }
}

