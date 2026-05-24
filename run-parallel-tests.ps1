# Run multiple test features in parallel
# Usage: .\run-parallel-tests.ps1

param(
    [ValidateSet('all', 'ui', 'api', 'custom')]
    [string]$Mode = 'all',
    
    [switch]$Headed,
    [switch]$Debug
)

function Run-Test-Parallel {
    param(
        [string[]]$Features,
        [string]$BrowserMode = 'headless'
    )
    
    $jobs = @()
    
    foreach ($feature in $Features) {
        Write-Host "Starting: $feature (Mode: $BrowserMode)" -ForegroundColor Cyan
        
        $job = Start-Job -ScriptBlock {
            param($feat, $mode)
            Set-Location "C:\Users\Admin\JS_Playwright"
            
            if ($mode -eq 'headed') {
                $env:HEADED = 'true'
            } elseif ($mode -eq 'debug') {
                $env:DEBUG = 'true'
            }
            
            npm test -- $feat 2>&1
        } -ArgumentList $feature, $BrowserMode
        
        $jobs += $job
    }
    
    Write-Host "`n⏳ Waiting for all tests to complete...`n" -ForegroundColor Yellow
    
    # Wait for all jobs and collect results
    foreach ($job in $jobs) {
        $result = Receive-Job -Job $job -Wait
        Write-Host $result
    }
    
    # Summary
    Write-Host "`n✓ All tests completed!" -ForegroundColor Green
    Get-Job | Remove-Job -Force
}

# Define test suites
$allFeatures = @(
    'features/api-testing.feature',
    'features/login.feature',
    'features/dashboard.feature',
    'features/complete-ecommerce-journey.feature'
)

$uiFeatures = @(
    'features/login.feature',
    'features/dashboard.feature',
    'features/complete-ecommerce-journey.feature'
)

$apiFeatures = @(
    'features/api-testing.feature'
)

# Determine mode
$browserMode = if ($Debug) { 'debug' } elseif ($Headed) { 'headed' } else { 'headless' }

Write-Host "🚀 Running Tests in Parallel" -ForegroundColor Green
Write-Host "Mode: $Mode | Browser: $browserMode`n" -ForegroundColor Cyan

switch ($Mode) {
    'all' {
        Run-Test-Parallel -Features $allFeatures -BrowserMode $browserMode
    }
    'ui' {
        Run-Test-Parallel -Features $uiFeatures -BrowserMode $browserMode
    }
    'api' {
        Run-Test-Parallel -Features $apiFeatures -BrowserMode $browserMode
    }
    'custom' {
        $features = Read-Host "Enter feature files (comma-separated)"
        $featureArray = $features -split ',' | ForEach-Object { $_.Trim() }
        Run-Test-Parallel -Features $featureArray -BrowserMode $browserMode
    }
}

# Generate combined report
Write-Host "`n📄 Generating combined report..." -ForegroundColor Cyan
node scripts/generateWordReport.js
Write-Host "✓ Report generated!" -ForegroundColor Green
