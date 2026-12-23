$ErrorActionPreference = 'Stop'
$source = Join-Path $PSScriptRoot '../HumorNetwork.client/public/content'
$output = New-Item -ItemType Directory -Force -Path (Join-Path $PSScriptRoot 'bin/media')
$archive = Join-Path $output.FullName 'content.tar.gz'
tar -czf $archive -C $source images.json sounds.json images sounds
if ($LASTEXITCODE -ne 0) { throw 'Media packaging failed.' }
Get-FileHash -LiteralPath $archive -Algorithm SHA256 | Format-List Path, Hash
