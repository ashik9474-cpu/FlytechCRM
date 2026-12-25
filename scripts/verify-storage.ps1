# Flytech TravelERP — Seagate Drive Verification & Environment Bootstrap
# Usage: . D:\TravelERP\scripts\verify-storage.ps1

$ErrorActionPreference = 'Stop'

$volume = Get-Volume | Where-Object { $_.FileSystemLabel -eq 'Seagate Expansion Drive' -and $_.DriveLetter } | Select-Object -First 1

if (-not $volume) {
    Write-Error "STOPPED: External 'Seagate Expansion Drive' is not connected. Refusing to fall back to C:\."
    exit 1
}

$driveRoot = "$($volume.DriveLetter):\"
$projectRoot = Join-Path $driveRoot 'TravelERP'

if (-not (Test-Path $projectRoot)) {
    Write-Error "STOPPED: Project directory '$projectRoot' not found on Seagate drive."
    exit 1
}

$freeGB = [math]::Round($volume.SizeRemaining / 1GB, 2)
$totalGB = [math]::Round($volume.Size / 1GB, 2)

# Ensure isolated subfolders exist
$subDirs = @('cache\npm', 'temp', 'database\pgdata', 'logs', 'backups', 'uploads')
foreach ($d in $subDirs) {
    $target = Join-Path $projectRoot $d
    if (-not (Test-Path $target)) {
        New-Item -ItemType Directory -Force -Path $target | Out-Null
    }
}

# Export project-scoped environment variables (current session only)
$env:TRAVELERP_ROOT          = $projectRoot
$env:TEMP                    = Join-Path $projectRoot 'temp'
$env:TMP                     = Join-Path $projectRoot 'temp'
$env:npm_config_cache        = Join-Path $projectRoot 'cache\npm'
$env:PNPM_HOME               = Join-Path $projectRoot 'tools\pnpm'
$env:PGDATA                  = Join-Path $projectRoot 'database\pgdata'
$env:NEXT_TELEMETRY_DISABLED = '1'

Write-Host "Seagate Drive Verified : $driveRoot ($($volume.FileSystemLabel))" -ForegroundColor Green
Write-Host "Project Root           : $projectRoot" -ForegroundColor Green
Write-Host "Available Space        : $freeGB GB free of $totalGB GB" -ForegroundColor Green
Write-Host "TEMP / TMP             : $env:TEMP" -ForegroundColor Cyan
Write-Host "npm_config_cache       : $env:npm_config_cache" -ForegroundColor Cyan
Write-Host "PGDATA                 : $env:PGDATA" -ForegroundColor Cyan
