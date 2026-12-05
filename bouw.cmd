@echo off
rem Bouwt de website opnieuw (map "site" = Arena, map "site-hoofdpagina" = asiankitchen.nl) en controleert alles.
cd /d "%~dp0"
node build.mjs
if errorlevel 1 goto einde
echo.
node tools\controleer-menu.mjs
:einde
echo.
pause
