@echo off
REM Generate per-scenario reports
echo Generating per-scenario reports...
node scripts\generatePerScenarioReports.js

REM Check if successful
if %errorlevel% equ 0 (
    echo.
    echo ===================================
    echo Reports generated successfully!
    echo ===================================
    echo.
    cd test-results
    dir /B *.docx
    cd ..
) else (
    echo.
    echo Error: Report generation failed
    exit /b 1
)
