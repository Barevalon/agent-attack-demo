@echo off
echo ======================================
echo EVALON ATTACK DEMO
echo ======================================
echo.
echo Starting servers...
echo.
echo Backend will run on: http://localhost:3001
echo Frontend will run on: http://localhost:3000
echo.
echo Press Ctrl+C to stop
echo ======================================
echo.

start "Attack Demo Backend" cmd /k "cd backend && npm start"
timeout /t 2 >nul
start "Attack Demo Frontend" cmd /k "cd frontend && npm start"

echo.
echo Servers starting in separate windows...
echo.
pause
