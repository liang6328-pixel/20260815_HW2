# Resume Filter - Windows PowerShell launcher
Write-Host "Resume Filter - Local Web App" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
$nodeCheck = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCheck) {
    Write-Host "Error: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "Warning: .env file not found" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please create a .env file with your DeepSeek API key:" -ForegroundColor Yellow
    Write-Host "  DEEPSEEK_API_KEY=sk-de...your_key_here" -ForegroundColor Gray
    Write-Host ""

    if (Test-Path ".env.example") {
        Copy-Item ".env.example" ".env"
        Write-Host "Created .env from template" -ForegroundColor Green
    }

    Write-Host ""
    Write-Host "Please edit .env and add your API key" -ForegroundColor Yellow
    Read-Host "Press Enter after you've updated .env"
}

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Cyan
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Error: Failed to install dependencies" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

# Start the server
Write-Host ""
Write-Host "Starting Resume Filter server..." -ForegroundColor Green
Write-Host "Opening browser to http://localhost:3000..." -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

Start-Sleep -Seconds 2

# Open browser
Start-Process "http://localhost:3000"

# Start the server
node server.js
