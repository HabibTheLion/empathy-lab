@echo off
setlocal
cd /d "%~dp0"
echo A11y Empathy Lab
echo Open http://127.0.0.1:8000/ after the server starts.
echo Keep this window open. Press Ctrl+C to stop.
where node >nul 2>&1
if not errorlevel 1 (
  node serve.mjs
  goto done
)
where py >nul 2>&1
if not errorlevel 1 (
  py -3 -m http.server 8000 --bind 127.0.0.1
  goto done
)
where python >nul 2>&1
if not errorlevel 1 (
  python -m http.server 8000 --bind 127.0.0.1
  goto done
)
echo Install Node.js or Python 3, then run this file again.
:done
pause
