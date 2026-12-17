# The single gate: the agent, the architect and CI run exactly this.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

function Step($name, [scriptblock]$cmd) {
    Write-Host "== $name"
    & $cmd
    if ($LASTEXITCODE -ne 0) {
        Write-Host "VERIFY: FAIL ($name)" -ForegroundColor Red
        exit 1
    }
}

Step "format"  { dotnet format AssetRegistry.slnx --verify-no-changes }
Step "build"   { dotnet build AssetRegistry.slnx -warnaserror -nologo -v q }
Step "test"    { dotnet test AssetRegistry.slnx --no-build -nologo -v q --logger "console;verbosity=minimal" }

Write-Host "VERIFY: PASS" -ForegroundColor Green
