@echo off
REM Commits whatever the daily Claude task changed and pushes it to GitHub.
REM The server then deploys it automatically (scripts/server-autodeploy.sh).
cd /d "%~dp0..\.."
git add -A
git diff --cached --quiet && (echo Nothing new to push.& exit /b 0)
set "MSG=Daily growth work"
for /f "usebackq tokens=* delims=" %%L in (`findstr /b /c:"## " docs\DAILY-LOG.md`) do if not defined FIRST set "FIRST=%%L"
if defined FIRST set "MSG=%FIRST:~3%"
git commit -q -m "%MSG%"
git push origin HEAD
