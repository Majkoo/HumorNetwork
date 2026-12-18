using System.Text.Json;
using OpenQA.Selenium;
using OpenQA.Selenium.Edge;


const string searchUrl = "https://pl.pinterest.com/search/pins/?q=reaction+folder&rs=typed&filter_genai=true";
var path = Path.Combine(AppContext.BaseDirectory, "appsettings.development.json");
if (args is not ([] or ["collect"] or ["fill"]))
{
    Console.Error.WriteLine("Usage: ImageGather [collect|fill]");
    return 1;
}

try
{
    var account = File.Exists(path)
        ? JsonSerializer.Deserialize<Settings>(File.ReadAllText(path))?.Pinterest
        : null;

    if (string.IsNullOrWhiteSpace(account?.Email) || string.IsNullOrWhiteSpace(account.Password))
    {
        Console.Error.WriteLine("Fill in Pinterest.Email and Pinterest.Password in ImageGather/appsettings.development.json (see appsettings.example.json).");
        return 1;
    }

    using var driver = new EdgeDriver(new EdgeOptions { PageLoadStrategy = PageLoadStrategy.Eager });
    driver.Manage().Timeouts().PageLoad = TimeSpan.FromSeconds(20);
    PinterestLogin.SignIn(driver, account);

    try
    {
        var output = PinCollector.OutputPath();
        if (args is ["fill"])
        {
            if (!PinCollector.Fill(driver, output)) Environment.ExitCode = 1;
        }
        else
        {
            const int limit = 2000;
            driver.Navigate().GoToUrl(searchUrl);
            var count = PinCollector.Save(driver, output, limit);
            Console.WriteLine($"Saved {count}/{limit} pins. Output path: {output}");
            if (count < limit) Environment.ExitCode = 1;
        }
    }
    catch (WebDriverTimeoutException)
    {
        Console.Error.WriteLine("Timed out collecting pin links.");
        Environment.ExitCode = 1;
    }
    catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or JsonException)
    {
        Console.Error.WriteLine($"Could not read or update images.json: {ex.Message}");
        Environment.ExitCode = 1;
    }
    Console.WriteLine("Press Enter to close Edge.");
    Console.ReadLine();
    return Environment.ExitCode;
}
catch (JsonException)
{
    Console.Error.WriteLine("Invalid JSON in appsettings.development.json.");
    return 1;
}
catch (WebDriverTimeoutException)
{
    Console.Error.WriteLine("Timed out waiting for Pinterest. Check the login form, credentials and verification prompts.");
    return 1;
}
catch (WebDriverException ex)
{
    Console.Error.WriteLine($"Edge automation failed ({ex.GetType().Name}). Check Edge and WebDriver availability.");
    return 1;
}
