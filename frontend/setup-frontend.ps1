# -------------------------------------------
# setup-frontend.ps1
# Safe local setup for frontend (Vite + React + TypeScript)
# -------------------------------------------

# Go to the frontend folder
$frontendPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $frontendPath

Write-Host "Creating local npm-global folder..." -ForegroundColor Cyan
if (-Not (Test-Path "npm-global")) {
    New-Item -ItemType Directory -Name "npm-global" | Out-Null
}

Write-Host "Configuring npm to use local folder..." -ForegroundColor Cyan
npm config set prefix "$frontendPath\npm-global"

# Add local npm bin to PATH for current session
$env:PATH="$frontendPath\npm-global\bin;$env:PATH"

Write-Host "Installing project dependencies from package.json..." -ForegroundColor Cyan
npm install

Write-Host "Installing essential dev tools (Vite, ESLint, React plugin)..." -ForegroundColor Cyan
npm install vite eslint @vitejs/plugin-react -D

Write-Host "Frontend setup complete!" -ForegroundColor Green
Write-Host "Run 'npm run dev' to start the development server." -ForegroundColor Green
