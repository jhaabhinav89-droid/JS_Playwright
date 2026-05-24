# Run parallel scenarios with @run_Parallel tag
# Usage: .\run-parallel-scenarios.ps1 [options]

param(
    [switch]$Headed,
    [switch]$Debug,
    [switch]$Report
)

Write-Host "🚀 Running Parallel Scenarios (@run_Parallel tag)" -ForegroundColor Green
Write-Host "================================================`n" -ForegroundColor Cyan

# Set environment variables
if ($Headed) {
    $env:HEADED = 'true'
    Write-Host "Browser Mode: HEADED`n" -ForegroundColor Yellow
} elseif ($Debug) {
    $env:PWDEBUG = '1'
    Write-Host "Mode: DEBUG`n" -ForegroundColor Yellow
} else {
    Write-Host "Browser Mode: HEADLESS`n" -ForegroundColor Yellow
}

# Run tests with @run_Parallel tag
Write-Host "Running: npm test -- --tags @run_Parallel`n" -ForegroundColor Cyan
npm test -- --tags @run_Parallel

if ($LASTEXITCODE -ne 0) {
    Write-Host "`n❌ Tests failed!" -ForegroundColor Red
    exit 1
}

Write-Host "`n✅ Tests completed successfully!" -ForegroundColor Green

# Generate report if requested
if ($Report) {
    Write-Host "`n📄 Generating Word report..." -ForegroundColor Cyan
    npm run report:regenerate
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`n✅ Report generated with dynamic filename!" -ForegroundColor Green
        Write-Host "📁 Check test-results/ directory for the report" -ForegroundColor Yellow
    } else {
        Write-Host "`n❌ Report generation failed!" -ForegroundColor Red
    }
} else {
    Write-Host "`nℹ️  Use -Report flag to generate Word report" -ForegroundColor Cyan
    Write-Host "   Example: .\run-parallel-scenarios.ps1 -Report`n" -ForegroundColor Gray
}

Write-Host "Done!`n" -ForegroundColor Green
