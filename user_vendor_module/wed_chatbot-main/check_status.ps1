# Wedding Chatbot Status Checker
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Wedding Chatbot Status Check" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check Backend
Write-Host "Checking Backend (Port 5000)..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/api/health" -Method GET -ErrorAction Stop
    Write-Host "✅ Backend: RUNNING" -ForegroundColor Green
    Write-Host "   Status: $($health.status)" -ForegroundColor White
    if ($health.rag_initialized) {
        Write-Host "   RAG Pipeline: ✅ INITIALIZED" -ForegroundColor Green
    } else {
        Write-Host "   RAG Pipeline: ⏳ INITIALIZING (please wait 2-5 minutes)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Backend: NOT RUNNING" -ForegroundColor Red
}

Write-Host ""

# Check Frontend
Write-Host "Checking Frontend (Port 3000)..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -ErrorAction Stop
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Frontend: RUNNING" -ForegroundColor Green
        Write-Host "   URL: http://localhost:3000" -ForegroundColor White
    }
} catch {
    Write-Host "❌ Frontend: NOT RUNNING" -ForegroundColor Red
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "1. Open http://localhost:3000 in your browser" -ForegroundColor White
Write-Host "2. Click the purple chat button in bottom-right" -ForegroundColor White
Write-Host "3. If RAG is still initializing, wait a few minutes" -ForegroundColor White
Write-Host "================================" -ForegroundColor Cyan