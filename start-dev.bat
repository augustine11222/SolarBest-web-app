@echo off
title SolarBest Energy - Dev Server
cd /d "%~dp0"
echo Starting Next.js dev server...
echo Local:   http://localhost:3000
echo Network: http://192.168.10.174:3000
echo.
echo Keep this window open. Press Ctrl+C to stop the server.
echo.
call npm run dev
pause
