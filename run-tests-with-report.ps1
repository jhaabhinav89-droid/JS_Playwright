# Run tests and generate Word report
# Usage: .\run-tests-with-report.ps1 [-Mode headed|debug] [-Feature "path/to/feature"]

param(
    [Parameter(Mandatory=$false)]
    [ValidateSet('headless', 'headed', 'debug')]
    [string]$Mode = 'headed',
    
    [Parameter(Mandatory=$false)]
    [string]$Feature = ''
)

Write-Host "╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   Test with Word Report Generator     ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Set environment variables
switch ($Mode) {
    'headed' {
        $env:HEADED = 'true'
        $env:PWDEBUG = '0'
        Write-Host "Mode: HEADED (Browser visible)" -ForegroundColor Yellow
    }
    'debug' {
        $env:HEADED = 'true'
        $env:PWDEBUG = '1'
        Write-Host "Mode: DEBUG (With DevTools)" -ForegroundColor Yellow
    }
    default {
        $env:HEADED = 'false'
        $env:PWDEBUG = '0'
        Write-Host "Mode: HEADLESS (No browser)" -ForegroundColor Green
    }
}

Write-Host ""

# Run tests
Write-Host "📋 Running tests..." -ForegroundColor Cyan
if ($Feature) {
    Write-Host "   Feature: $Feature" -ForegroundColor Gray
    npm test -- $Feature
} else {
    Write-Host "   Running all tests..." -ForegroundColor Gray
    npm test
}

Write-Host ""

# Generate Word report
Write-Host "📄 Generating Word report..." -ForegroundColor Cyan
node scripts/generateWordReport.js

Write-Host ""
Write-Host "✓ Done!" -ForegroundColor Green
Write-Host ""

# Check if report exists and offer to open it
$reportPath = "test-results/Test_Report.docx"
if (Test-Path $reportPath) {
    Write-Host "📂 Report location: $reportPath" -ForegroundColor Green
    $openReport = Read-Host "Open report now? (y/n)"
    if ($openReport -eq 'y' -or $openReport -eq 'yes') {
        Start-Process $reportPath
    }
} else {
    Write-Host "⚠️  Report not found at $reportPath" -ForegroundColor Red
}
