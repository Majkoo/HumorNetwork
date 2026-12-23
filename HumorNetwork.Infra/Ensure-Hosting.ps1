param(
    [string] $ResourceGroup = 'rg-localhumormodel',
    [string] $Name = 'localhumormodel',
    [string] $Location = 'westeurope'
)

$ErrorActionPreference = 'Stop'
function Invoke-AzureCli {
    $result = az @args --only-show-errors --output json
    if ($LASTEXITCODE -ne 0) { throw "Azure CLI failed during $($args[0]) $($args[1])." }
    if ($result) { $result | ConvertFrom-Json }
}

$exists = Invoke-AzureCli group exists --name $ResourceGroup
if ($exists -eq $false) {
    Write-Host "Creating resource group $ResourceGroup."
    $null = Invoke-AzureCli group create --name $ResourceGroup --location $Location
} elseif ($exists -ne $true) {
    throw 'Unable to determine resource group status.'
}

$sites = Invoke-AzureCli staticwebapp list --resource-group $ResourceGroup
$site = $sites | Where-Object name -EQ $Name
if (!$site) {
    Write-Host "Provisioning $Name on the Free plan."
    $template = Join-Path $PSScriptRoot 'main.bicep'
    $null = Invoke-AzureCli deployment group create --resource-group $ResourceGroup --template-file $template --parameters "name=$Name" "location=$Location"
    $site = Invoke-AzureCli staticwebapp show --resource-group $ResourceGroup --name $Name
}
if ($site.sku.name -ne 'Free' -or !$site.defaultHostname) {
    throw 'Expected a Free Static Web App with a default hostname. Check the target before publishing.'
}

Write-Host "Hosting ready at https://$($site.defaultHostname)"
if ($env:GITHUB_OUTPUT) {
    $credentials = Invoke-AzureCli staticwebapp secrets list --resource-group $ResourceGroup --name $Name
    $token = $credentials.properties.apiKey
    if (!$token) { throw 'Azure returned no Static Web Apps deployment token.' }
    Write-Host "::add-mask::$token"
    Add-Content -LiteralPath $env:GITHUB_OUTPUT -Value "token=$token" -Encoding utf8
}
