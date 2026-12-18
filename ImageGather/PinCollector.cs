using System.Text.Json;
using System.Text.Json.Serialization;
using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;

internal static class PinCollector
{
    private record Pin(
        [property: JsonPropertyName("id")] long Id,
        [property: JsonPropertyName("vendor-url")] string VendorUrl,
        [property: JsonPropertyName("img-url"), JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
        string? ImageUrl = null)
    {
        [JsonExtensionData]
        public Dictionary<string, JsonElement>? Extra { get; set; }
    }

    private static string LinkKey(string url) =>
        Uri.TryCreate(url, UriKind.Absolute, out var uri) ? uri.GetLeftPart(UriPartial.Path).TrimEnd('/') : url;

    public static string OutputPath()
    {
        for (var dir = new DirectoryInfo(AppContext.BaseDirectory); dir != null; dir = dir.Parent)
            if (File.Exists(Path.Combine(dir.FullName, "ImageGather.csproj")))
                return Path.Combine(dir.FullName, "images.json");

        throw new DirectoryNotFoundException("Cannot locate ImageGather.csproj above the executable.");
    }

    private static readonly JsonSerializerOptions JsonOptions = new() { WriteIndented = true };

    private static List<Pin> Read(string output) =>
        JsonSerializer.Deserialize<List<Pin>>(File.ReadAllText(output)) ?? throw new JsonException("Expected a pin array.");

    private static void Write(string output, List<Pin> pins)
    {
        var temp = output + ".tmp";
        File.WriteAllText(temp, JsonSerializer.Serialize(pins, JsonOptions));
        File.Move(temp, output, overwrite: true);
    }

    public static bool Fill(IWebDriver driver, string output)
    {
        var pins = Read(output);
        var wait = new WebDriverWait(driver, TimeSpan.FromSeconds(12));
        wait.IgnoreExceptionTypes(typeof(StaleElementReferenceException));
        var updated = 0;
        var missing = pins.Count(pin => string.IsNullOrWhiteSpace(pin.ImageUrl));
        for (var i = 0; i < pins.Count; i++)
        {
            var pin = pins[i];
            if (!string.IsNullOrWhiteSpace(pin.ImageUrl)) continue;
            if (!Uri.TryCreate(pin.VendorUrl, UriKind.Absolute, out var url) || url.Scheme is not ("https" or "http"))
            {
                Console.Error.WriteLine($"Invalid vendor-url for pin {pin.Id}.");
                continue;
            }

            Console.WriteLine($"[{i + 1}/{pins.Count}] Loading pin {pin.Id}: {url}");
            try
            {
                driver.Navigate().GoToUrl(url);
                var src = wait.Until(browser => browser.FindElements(By.CssSelector(
                        "[data-test-id='closeup-image'] img, img[data-test-id='closeup-image'], " +
                        "[data-test-id='pin-closeup-image'] img, [data-test-id='closeup-visual-container'] img"))
                    .Where(img => img.Displayed && int.TryParse(img.GetDomProperty("naturalWidth"), out var width) && width > 1)
                    .Select(img => img.GetDomProperty("currentSrc"))
                    .FirstOrDefault(value => value?.StartsWith("https://") == true));
                pins[i] = pin with { ImageUrl = src };
            }
            catch (WebDriverException ex) when (ex is not NoSuchWindowException)
            {
                Console.Error.WriteLine($"Skipping pin {pin.Id}: {ex.Message}");
                continue;
            }

            Write(output, pins);
            updated++;
        }

        Console.WriteLine($"Updated {updated} image URLs. Still missing: {missing - updated}.");
        return updated == missing;
    }

    public static int Save(IWebDriver driver, string output, int limit)
    {
        var pins = File.Exists(output) ? Read(output) : [];
        var lastId = pins.Count > 0 ? pins.Max(pin => pin.Id) : 0;
        var seenLinks = pins.Select(pin => LinkKey(pin.VendorUrl)).ToHashSet();
        var scanned = new HashSet<string>();
        var added = 0;
        var js = (IJavaScriptExecutor)driver;
        var wait = new WebDriverWait(driver, TimeSpan.FromSeconds(15));
        var idle = 0;
        while (added < limit && idle < 3)
        {
            string[] urls;
            try
            {
                urls = wait.Until(_ =>
                {
                    var links = (IEnumerable<object>)js.ExecuteScript("""
                        return [...document.querySelectorAll("a[href*='/pin/'] img")]
                            .filter(img => img.getClientRects().length && img.getBoundingClientRect().top < innerHeight
                                && img.getBoundingClientRect().bottom > 0)
                            .map(img => img.closest('a').href);
                        """)!;
                    var fresh = links.Cast<string>().Where(url => scanned.Add(LinkKey(url))).ToArray();
                    return fresh.Length > 0 ? fresh : null;
                })!;
                idle = 0;
            }
            catch (WebDriverTimeoutException)
            {
                idle++;
                urls = [];
            }

            var before = added;
            foreach (var url in urls)
            {
                if (!seenLinks.Add(LinkKey(url))) continue;
                pins.Add(new Pin(checked(++lastId), url));
                if (++added == limit) break;
            }

            if (added > before)
            {
                Write(output, pins);
                Console.WriteLine($"Added {added}/{limit} pins. Total: {pins.Count}");
                if (added == limit) break;
            }

            js.ExecuteScript("window.scrollBy(0, innerHeight * 0.8)");
            wait.Timeout = TimeSpan.FromSeconds(4);
        }
        return added;
    }
}
