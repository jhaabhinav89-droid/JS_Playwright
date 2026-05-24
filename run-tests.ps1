# Playwright BDD Test Runner - Easy Options Menu

function Show-Menu {
    Clear-Host
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  Playwright BDD Test Runner" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Choose a test option:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Run ALL tests (headless)" -ForegroundColor White
    Write-Host "2. Run ALL tests (headed - with browser)" -ForegroundColor White
    Write-Host "3. Run ALL tests (debug mode)" -ForegroundColor White
    Write-Host ""
    Write-Host "4. Run API tests only" -ForegroundColor Cyan
    Write-Host "5. Run Generic UI tests" -ForegroundColor Cyan
    Write-Host "6. Run Login tests" -ForegroundColor Cyan
    Write-Host "7. Run E-Commerce Journey" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "8. Run specific feature file" -ForegroundColor Magenta
    Write-Host "9. Run with specific browser (chromium/firefox/webkit)" -ForegroundColor Magenta
    Write-Host ""
    Write-Host "10. Install Playwright browsers" -ForegroundColor Red
    Write-Host "11. View test results" -ForegroundColor Blue
    Write-Host ""
    Write-Host "0. Exit" -ForegroundColor Gray
    Write-Host ""
}

function Run-Test {
    param(
        [string]$Feature,
        [string]$Mode = "headless",
        [string]$Browser = "chromium"
    )
    
    $env:HEADED = if ($Mode -eq "headed") { "true" } else { "false" }
    $env:PWDEBUG = if ($Mode -eq "debug") { "1" } else { "0" }
    $env:BROWSER = $Browser
    
    Write-Host "Running: npm test -- $Feature" -ForegroundColor Green
    Write-Host "Mode: $Mode | Browser: $Browser" -ForegroundColor Yellow
    Write-Host ""
    
    npm test -- $Feature
}

do {
    Show-Menu
    $choice = Read-Host "Enter your choice (0-11)"
    
    switch ($choice) {
        "1" {
            Run-Test "" "headless"
        }
        "2" {
            Run-Test "" "headed"
        }
        "3" {
            Run-Test "" "debug"
        }
        "4" {
            Run-Test "features/api-testing.feature" "headed"
        }
        "5" {
            Run-Test "features/generic-examples.feature" "headed"
        }
        "6" {
            Run-Test "features/login.feature" "headed"
        }
        "7" {
            Run-Test "features/complete-ecommerce-journey.feature" "headed"
        }
        "8" {
            $featurePath = Read-Host "Enter feature file path (e.g., features/api-testing.feature)"
            if (Test-Path $featurePath) {
                Run-Test $featurePath "headed"
            } else {
                Write-Host "File not found: $featurePath" -ForegroundColor Red
            }
        }
        "9" {
            Write-Host "Available browsers: chromium, firefox, webkit" -ForegroundColor Yellow
            $browser = Read-Host "Enter browser name"
            $feature = Read-Host "Enter feature path (leave empty for all)"
            if ($feature -eq "") {
                Run-Test "" "headed" $browser
            } else {
                Run-Test $feature "headed" $browser
            }
        }
        "10" {
            Write-Host "Installing Playwright browsers..." -ForegroundColor Green
            npx playwright install
            Write-Host "Browsers installed!" -ForegroundColor Green
        }
        "11" {
            Write-Host "Opening test results..." -ForegroundColor Green
            if (Test-Path "test-results/report.html") {
                Start-Process "test-results/report.html"
            } else {
                Write-Host "No test results found. Run tests first!" -ForegroundColor Yellow
            }
        }
        "0" {
            Write-Host "Exiting..." -ForegroundColor Cyan
            exit
        }
        default {
            Write-Host "Invalid choice. Please try again." -ForegroundColor Red
            Start-Sleep -Seconds 2
        }
    }
    
    if ($choice -ne "0") {
        Write-Host ""
        Write-Host "Press any key to continue..." -ForegroundColor Gray
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
} while ($choice -ne "0")
