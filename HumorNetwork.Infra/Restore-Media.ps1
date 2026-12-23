param(
    [Parameter(Mandatory)] [string] $Archive,
    [Parameter(Mandatory)] [string] $Site,
    [Parameter(Mandatory)] [ValidatePattern('^[0-9a-fA-F]{64}$')] [string] $Sha256
)

$ErrorActionPreference = 'Stop'
if ((Get-FileHash -LiteralPath $Archive -Algorithm SHA256).Hash -ne $Sha256) {
    throw 'The downloaded media archive does not match MEDIA_SHA256.'
}
$content = Join-Path $Site 'content'
if (Test-Path -LiteralPath $content) { throw 'Expected a clean site without a content directory.' }
$null = New-Item -ItemType Directory -Path $content
tar -xzf $Archive -C $content
if ($LASTEXITCODE -ne 0) { throw 'Media extraction failed.' }
