$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

blood test
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

blood check
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

blood lint
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

blood build --target wasm32-unknown-unknown --emit cdylib --opt s -o portfolio.wasm
exit $LASTEXITCODE
