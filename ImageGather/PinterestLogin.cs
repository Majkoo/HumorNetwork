using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;

internal static class PinterestLogin
{
    public static void SignIn(IWebDriver driver, Credentials account)
    {
        driver.Navigate().GoToUrl("https://pl.pinterest.com/login/");
        var wait = new WebDriverWait(driver, TimeSpan.FromSeconds(30));
        wait.IgnoreExceptionTypes(typeof(StaleElementReferenceException));
        IWebElement Visible(string selector) => wait.Until(browser =>
            browser.FindElements(By.CssSelector(selector)).FirstOrDefault(e => e.Displayed && e.Enabled))!;
        Visible("input#email, input[name='id'], input[type='email']").SendKeys(account.Email.Trim());
        Visible("input[type='password']").SendKeys(account.Password);
        Visible("form button[type='submit'], [data-test-id='registerFormSubmitButton']").Click();
        Console.WriteLine("Complete any additional verification in Edge within 3 minutes.");
        wait.Timeout = TimeSpan.FromMinutes(3);
        wait.Until(browser => browser.Manage().Cookies.GetCookieNamed("_auth")?.Value == "1"
            || browser.FindElements(By.CssSelector("[data-test-id='header-profile']")).Any(e => e.Displayed));
    }
}

record Settings(Credentials? Pinterest);
record Credentials(string Email, string Password);

