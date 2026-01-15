# dev-stop.ps1
# -----------------------------------
# Gracefully stop Frontend, Backend, PostgreSQL
# -----------------------------------

Write-Host "Stopping Field Job Planning App..."

# --- 1. Stop Backend (uvicorn / Python) ---
Write-Host "Stopping Backend (uvicorn)..."

Get-Process python -ErrorAction SilentlyContinue |
Where-Object {
    $_.Path -and $_.Path -like "*Planner\\backend\\venv*"
} |
ForEach-Object {
    Write-Host "Stopping python process ID $($_.Id)"
    Stop-Process -Id $_.Id -Force
}

# --- 2. Stop Frontend (Vite / Node) ---
Write-Host "Stopping Frontend (Vite)..."

Get-Process node -ErrorAction SilentlyContinue |
Where-Object {
    $_.Path -and $_.Path -like "*Planner\\frontend*"
} |
ForEach-Object {
    Write-Host "Stopping node process ID $($_.Id)"
    Stop-Process -Id $_.Id -Force
}

# --- 3. Stop PostgreSQL (Optional) ---
$pgService = "postgresql-x64-15"

$service = Get-Service -Name $pgService -ErrorAction SilentlyContinue
if ($service -and $service.Status -eq "Running") {
    Write-Host "Stopping PostgreSQL service ($pgService)..."
    Stop-Service $pgService
} else {
    Write-Host "PostgreSQL already stopped or not found."
}

Write-Host "Shutdown complete."
