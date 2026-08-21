@echo off
echo Resume Filter - Local Web App
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist .env (
    echo Warning: .env file not found
    echo.
    echo Please create a .env file with your DeepSeek API key:
    echo   DEEPSEEK_API_KEY=sk-de...your_key_here
    echo.
    echo You can copy from .env.example:
    copy .env.example .env
    echo.
    echo Please edit .env and add your API key
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Error: Failed to install dependencies
        pause
        exit /b 1
    )
)

REM Start the server
echo.
echo Starting Resume Filter server...
echo Opening browser to http://localhost:3000...
echo.
echo Press Ctrl+C to stop the server
echo.

timeout /t 2 /nobreak
start http://localhost:3000

node server.js
