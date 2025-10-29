Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Wedding Chatbot Status Check" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check Backend
Write-Host "Backend (Flask):" -ForegroundColor Yellow
try {
    $backend = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing -TimeoutSec 3
    $healthData = $backend.Content | ConvertFrom-Json
    Write-Host "  Status: " -NoNewline
    Write-Host "✅ RUNNING" -ForegroundColor Green
    Write-Host "  URL: http://localhost:5000"
    Write-Host "  RAG Initialized: $($healthData.rag_initialized)"
} catch {
    Write-Host "  Status: " -NoNewline
    Write-Host "❌ NOT RUNNING" -ForegroundColor Red
}

Write-Host ""

# Check Frontend
Write-Host "Frontend (React):" -ForegroundColor Yellow
$frontendRunning = Test-NetConnection -ComputerName localhost -Port 3000 -InformationLevel Quiet -WarningAction SilentlyContinue
if ($frontendRunning) {
    Write-Host "  Status: " -NoNewline
    Write-Host "✅ RUNNING" -ForegroundColor Green
    Write-Host "  URL: http://localhost:3000"
} else {
    Write-Host "  Status: " -NoNewline
    Write-Host "❌ NOT RUNNING" -ForegroundColor Red
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Open http://localhost:3000 in your browser!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan