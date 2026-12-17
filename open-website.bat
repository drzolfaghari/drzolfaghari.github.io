@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Starting local preview server...
start "" http://127.0.0.1:4173/
npm run preview -- --port 4173 --host 127.0.0.1
