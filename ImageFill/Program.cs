using System.Text.Json;
using System.Text.Json.Nodes;
using OpenQA.Selenium;
using OpenQA.Selenium.Edge;

try
{
    var dir = new DirectoryInfo(AppContext.BaseDirectory);
    while (dir != null && !File.Exists(Path.Combine(dir.FullName, "ImageFill.csproj")))
        dir = dir.Parent;
    var source = Path.Combine(dir?.Parent?.FullName ?? throw new DirectoryNotFoundException("ImageFill"), "ImageGather");
    var output = Path.Combine(source, "images.json");
    var pins = JsonNode.Parse(File.ReadAllText(output))!.AsArray();
    if (!pins.OfType<JsonObject>().Any(ImageFiller.Missing))
    {
        Console.WriteLine("No missing image URLs.");
        return 0;
    }

    var config = File.ReadAllText(Path.Combine(source, "appsettings.development.json"));
    var account = JsonSerializer.Deserialize<Settings>(config)?.Pinterest;
    if (string.IsNullOrWhiteSpace(account?.Email) || string.IsNullOrWhiteSpace(account.Password))
    {
        Console.Error.WriteLine("Set Pinterest.Email and Pinterest.Password in ImageGather/appsettings.development.json.");
        return 1;
    }

    using var driver = new EdgeDriver(new EdgeOptions { PageLoadStrategy = PageLoadStrategy.None });
    PinterestLogin.SignIn(driver, account);
    return ImageFiller.Run(driver, pins, output);
}
catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or JsonException or WebDriverException)
{
    Console.Error.WriteLine(ex.Message);
    return 1;
}
