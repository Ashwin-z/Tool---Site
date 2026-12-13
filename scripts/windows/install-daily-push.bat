@echo off
REM Run this ONCE (double-click). It registers a Windows scheduled task that
REM runs daily-push.bat every day at 18:00 to commit and push the days work.
schtasks /Create /F /SC DAILY /ST 18:00 /TN "ToolMint daily push" /TR "\"%~dp0daily-push.bat\""
echo.
echo Done. To test it right now:  schtasks /Run /TN "ToolMint daily push"
echo To remove it later:          schtasks /Delete /TN "ToolMint daily push" /F
pause
