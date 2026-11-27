@echo off
setlocal
cd /d "%~dp0"

echo Starting Athar Green on http://127.0.0.1:7070 ...
where py >nul 2>&1
if %errorlevel% equ 0 goto run_py
where python >nul 2>&1
if %errorlevel% equ 0 goto run_python

echo.
echo Python 3 was not found. Please install Python 3, then run this file again.
pause
exit /b 1

:run_py
py -3 run_local.py
goto finished

:run_python
python run_local.py

:finished
if errorlevel 1 (
  echo.
  echo Athar Green could not start. Check whether port 7070 is already in use.
  pause
)
