using System.Text.Json;
using System.Text.Json.Nodes;
using OpenQA.Selenium;

internal static class ImageFiller
{
    private const int Parallelism = 5;
    private static readonly JsonSerializerOptions Options = new() { WriteIndented = true };
    private record Job(JsonObject Pin, Uri Url, long Started, bool Retried);

    public static bool Missing(JsonObject pin) => string.IsNullOrWhiteSpace(pin["img-url"]?.ToString());

    public static int Run(IWebDriver driver, JsonArray pins, string output)
    {
        var queue = new Queue<JsonObject>(pins.OfType<JsonObject>().Where(Missing));
        var total = queue.Count;
        var active = new Dictionary<string, Job>();
        var js = (IJavaScriptExecutor)driver;
        var saved = 0;
        var videos = 0;

        void StartNext(string handle)
        {
            while (queue.TryDequeue(out var pin))
            {
                if (!Uri.TryCreate(pin["vendor-url"]?.ToString(), UriKind.Absolute, out var url)
                    || url.Scheme is not ("https" or "http") || !url.AbsolutePath.StartsWith("/pin/"))
                {
                    Console.Error.WriteLine($"Invalid link for ID {pin["id"]}");
                    continue;
                }

                // Mark the previous document so asynchronous navigation cannot return the last pin.
                js.ExecuteScript("document.__oldPin = true");
                driver.Navigate().GoToUrl(url);
                active[handle] = new Job(pin, url, Environment.TickCount64, false);
                return;
            }
        }

        for (var i = 0; i < Parallelism && queue.Count > 0; i++)
        {
            if (i > 0) driver.SwitchTo().NewWindow(WindowType.Tab);
            StartNext(driver.CurrentWindowHandle);
        }

        while (active.Count > 0)
        {
            foreach (var (handle, job) in active.ToArray())
            {
                driver.SwitchTo().Window(handle);
                var result = js.ExecuteScript("""
                    if (document.__oldPin || location.pathname.replace(/\/$/, '') !== arguments[0]) return null;
                    const media = document.querySelector("[data-test-id='closeup-visual-container']") ||
                        document.querySelector("[data-test-id='closeup-image'],[data-test-id='pin-closeup-image'],[data-test-id='closeup-video']");
                    if (!media) return null;
                    if (media.matches('video,[data-test-id="closeup-video"]') || media.querySelector('video')) return 'video';
                    const img = media.matches('img') ? media : media.querySelector('img');
                    return img?.complete && img.naturalWidth > 1 && img.currentSrc.startsWith('https://')
                        ? img.currentSrc : null;
                    """, job.Url.AbsolutePath.TrimEnd('/')) as string;

                if (result == null)
                {
                    if (Environment.TickCount64 - job.Started < 3000) continue;
                    if (!job.Retried)
                    {
                        Console.WriteLine($"Retrying {job.Url}");
                        driver.Navigate().GoToUrl(job.Url);
                        active[handle] = job with { Started = Environment.TickCount64, Retried = true };
                        continue;
                    }
                    Console.Error.WriteLine($"No media found, keeping ID {job.Pin["id"]}");
                }
                else
                {
                    if (result == "video")
                    {
                        pins.Remove(job.Pin);
                        videos++;
                    }
                    else
                    {
                        job.Pin["img-url"] = result;
                        saved++;
                    }
                    File.WriteAllText(output + ".tmp", pins.ToJsonString(Options));
                    File.Move(output + ".tmp", output, true);
                    Console.WriteLine($"ID {job.Pin["id"]}: {(result == "video" ? "removed video" : "saved")}");
                }

                active.Remove(handle);
                StartNext(handle);
            }
            if (active.Count > 0) Thread.Sleep(100);
        }

        var failed = total - saved - videos;
        Console.WriteLine($"Saved: {saved}, removed videos: {videos}, unresolved: {failed}");
        return failed == 0 ? 0 : 1;
    }
}
