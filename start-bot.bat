@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Запуск YouTube -> Telegram бота...
node bot.mjs
pause
