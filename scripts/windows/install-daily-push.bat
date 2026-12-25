@echo off
REM Run this ONCE (double-click). It registers a Windows scheduled task that
REM runs daily-push.bat every day at 18:00 to commit and push the days work.
REM If the PC is asleep or switched off at 18:00, Windows runs it as soon as
REM the PC is back on, and it also runs on battery power. Running this file
REM again is safe: it replaces the old task with the same name.
set "PUSH=%~dp0daily-push.bat"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference = 'Stop'; $a = New-ScheduledTaskAction -Execute $env:PUSH; $t = New-ScheduledTaskTrigger -Daily -At '18:00'; $s = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 1); Register-ScheduledTask -TaskName 'ToolMint daily push' -Action $a -Trigger $t -Settings $s -Force | Out-Null"
if errorlevel 1 goto basic
echo.
echo Done. The daily push runs at 18:00, or as soon as the PC is on after a missed 18:00.
goto end
:basic
echo.
echo The full setup did not work, so the basic daily task was created instead.
echo It runs at 18:00 only if the PC is on at that time.
schtasks /Create /F /SC DAILY /ST 18:00 /TN "ToolMint daily push" /TR "\"%PUSH%\""
:end
echo.
echo To test it right now:  schtasks /Run /TN "ToolMint daily push"
echo To remove it later:    schtasks /Delete /TN "ToolMint daily push" /F
pause
