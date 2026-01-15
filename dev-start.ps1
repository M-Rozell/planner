# dev-start.ps1
# -----------------------------------
# Script to start backend (FastAPI) and frontend (Vite/React) and open browser when ready
# -----------------------------------

# --- 1. Start Backend ---
Write-Host "Starting Backend..."
Start-Process powershell -ArgumentList '-NoExit', '-Command', "
    cd 'C:\Users\MaggieRozell\Desktop\x\0004 - Planner\Planner\backend';
    .\venv\Scripts\Activate.ps1;
    uvicorn app.main:app --reload
"

# --- 2. Start Frontend ---
Write-Host "Starting Frontend..."
Start-Process powershell -ArgumentList '-NoExit', '-Command', "
    cd 'C:\Users\MaggieRozell\Desktop\x\0004 - Planner\Planner\frontend';
    npm run dev
"

# --- 3. Wait until Vite is ready ---
$frontendUrl = 'http://localhost:5173'
Write-Host "Waiting for frontend to be ready at $frontendUrl..."
while ($true) {
    try {
        $response = Invoke-WebRequest -Uri $frontendUrl -UseBasicParsing -TimeoutSec 2
        if ($response.StatusCode -eq 200) {
            break
        }
    } catch {
        Start-Sleep -Milliseconds 500
    }
}

# --- 4. Open Frontend in Browser ---
Write-Host "Frontend is ready! Opening browser..."
Start-Process $frontendUrl

Write-Host "All processes started!"

