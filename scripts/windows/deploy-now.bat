@echo off
REM One-click deploy: commit + push to GitHub, then rebuild the live site on the server
REM (with automatic rollback if the build fails) and make sure auto-deploy is switched on.
cd /d "%~dp0..\.."
set "LOG=%~dp0deploy-now.log"
echo ==== %date% %time% ==== > "%LOG%"
echo [1/2] Pushing code to GitHub...
call "%~dp0daily-push.bat" >> "%LOG%" 2>&1
echo push exit code: %errorlevel% >> "%LOG%"
echo [2/2] Updating the server (takes 3-6 minutes)...
ssh -o BatchMode=yes -o ConnectTimeout=20 -o StrictHostKeyChecking=accept-new root@toolmint.tools "cd /srv/toolmint && B=$(git rev-parse --abbrev-ref HEAD) && echo server branch $B && git fetch -q origin $B && git show origin/$B:scripts/server-autodeploy.sh > /tmp/toolmint-ad.sh && bash /tmp/toolmint-ad.sh; echo deploy script exit $?; (crontab -l 2>/dev/null | grep -v toolmint-ad; echo '*/30 * * * * cd /srv/toolmint && git fetch -q origin relaunch-invoice-generator && git show FETCH_HEAD:scripts/server-autodeploy.sh > /tmp/toolmint-ad.sh && bash /tmp/toolmint-ad.sh >> /var/log/toolmint-autodeploy.log 2>&1') | crontab - && echo cron installed; git log -1 --format=live-now:%%h_%%s" >> "%LOG%" 2>&1
echo ssh exit code: %errorlevel% >> "%LOG%"
echo.
type "%LOG%"
echo.
echo Done. You can close this window.
timeout /t 60
