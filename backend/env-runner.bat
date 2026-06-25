@echo off
setlocal EnableExtensions DisableDelayedExpansion

set "SCRIPT_DIR=%~dp0"
set "ENV_FILE=%SCRIPT_DIR%.env"

if /I "%~1"=="--env" (
  set "ENV_FILE=%~2"
  shift
  shift
)

if not exist "%ENV_FILE%" (
  echo ERROR: Env file not found: %ENV_FILE%
  exit /b 1
)

echo Loading env file: %ENV_FILE%

for /f "usebackq tokens=* delims=" %%L in ("%ENV_FILE%") do (
  call :load_env_line "%%L"
)

if "%~1"=="" (
  echo Loaded env vars.
  cmd /k
) else (
  call %*
  exit /b %ERRORLEVEL%
)

exit /b 0

:load_env_line
set "line=%~1"

if not defined line exit /b 0

for /f "tokens=* delims= " %%A in ("%line%") do set "line=%%A"

if not defined line exit /b 0
if "%line:~0,1%"=="#" exit /b 0
if /I "%line:~0,7%"=="export " set "line=%line:~7%"

for /f "tokens=1,* delims==" %%A in ("%line%") do (
  if not "%%A"=="" set "%%A=%%B"
)

exit /b 0