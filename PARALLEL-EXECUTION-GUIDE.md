# 🚀 Running Scripts in Parallel Guide

## 1. PowerShell Parallel Execution

### Run All Tests in Parallel
```powershell
.\run-parallel-tests.ps1
```

### Run UI Tests in Parallel
```powershell
.\run-parallel-tests.ps1 -Mode ui
```

### Run with Options
```powershell
# Headed mode (visible browser)
.\run-parallel-tests.ps1 -Mode all -Headed

# Debug mode
.\run-parallel-tests.ps1 -Mode all -Debug

# Custom features
.\run-parallel-tests.ps1 -Mode custom
```

---

## 2. Using PowerShell Start-Job (Manual)

### Run Multiple Tests Simultaneously
```powershell
# Test 1 (background)
$job1 = Start-Job {
    Set-Location C:\Users\Admin\JS_Playwright
    npm test -- features/api-testing.feature
}

# Test 2 (background)
$job2 = Start-Job {
    Set-Location C:\Users\Admin\JS_Playwright
    npm test -- features/login.feature
}

# Test 3 (background)
$job3 = Start-Job {
    Set-Location C:\Users\Admin\JS_Playwright
    npm test -- features/complete-ecommerce-journey.feature
}

# Wait for all to complete
$job1, $job2, $job3 | Wait-Job

# View results
Receive-Job -Job $job1
Receive-Job -Job $job2
Receive-Job -Job $job3

# Cleanup
Get-Job | Remove-Job
```

### Run and Monitor Progress
```powershell
$jobs = @()

# Start 3 test jobs
$jobs += Start-Job { npm test -- features/api-testing.feature }
$jobs += Start-Job { npm test -- features/login.feature }
$jobs += Start-Job { npm test -- features/dashboard.feature }

# Monitor real-time
while ($jobs.State -contains 'Running') {
    Clear-Host
    Write-Host "⏳ Running: $(@($jobs | Where-Object State -eq 'Running').Count) jobs"
    Start-Sleep -Seconds 2
}

Write-Host "✓ All jobs completed!"
```

---

## 3. Using Ampersand (&) for Multiple Commands

### Run in Separate Terminals (Windows)
```powershell
# Open separate PowerShell windows running tests
Start-Process powershell -ArgumentList "-Command npm test -- features/api-testing.feature"
Start-Process powershell -ArgumentList "-Command npm test -- features/login.feature"
Start-Process powershell -ArgumentList "-Command npm test -- features/dashboard.feature"
```

### Run Tests in Background
```powershell
# Run test 1 in background
npm test -- features/api-testing.feature &

# Run test 2 in background
npm test -- features/login.feature &

# Run test 3 in background
npm test -- features/dashboard.feature &

# Wait for all background jobs
wait
```

---

## 4. Node.js Parallel Execution

### Using npm-run-all (Fast Parallel)
```bash
# Install (one time)
npm install --save-dev npm-run-all

# Create package.json scripts
"test:api": "npm test -- features/api-testing.feature",
"test:login": "npm test -- features/login.feature",
"test:ui": "npm test -- features/complete-ecommerce-journey.feature",
"test:all:parallel": "run-p test:api test:login test:ui"

# Run in parallel
npm run test:all:parallel
```

### Using Child Process (Node.js Script)
Create `scripts/run-parallel.js`:
```javascript
const { spawn } = require('child_process');

function runTest(feature, name) {
  return new Promise((resolve, reject) => {
    const process = spawn('npm', ['test', '--', feature], {
      cwd: process.cwd(),
      stdio: 'inherit'
    });

    process.on('close', (code) => {
      if (code === 0) {
        console.log(`✓ ${name} completed`);
        resolve();
      } else {
        console.log(`✗ ${name} failed`);
        reject();
      }
    });
  });
}

async function runAllParallel() {
  console.log('🚀 Running all tests in parallel...\n');
  
  try {
    await Promise.all([
      runTest('features/api-testing.feature', 'API Tests'),
      runTest('features/login.feature', 'Login Tests'),
      runTest('features/dashboard.feature', 'Dashboard Tests'),
      runTest('features/complete-ecommerce-journey.feature', 'E-Commerce Tests')
    ]);
    
    console.log('\n✓ All tests passed!');
  } catch (error) {
    console.log('\n✗ Some tests failed');
    process.exit(1);
  }
}

runAllParallel();
```

Run it:
```bash
node scripts/run-parallel.js
```

---

## 5. Cucumber Parallel Execution (Native)

### Run Multiple Scenarios in Parallel
```bash
# Using npx with parallel option
npx cucumber-js --parallel 4
```

### Update cucumber.js for Parallel
```javascript
module.exports = {
  default: {
    parallel: 4,  // Number of parallel workers
    require: ['features/step_definitions/**/*.js'],
    requireModule: ['@babel/register'],
    format: ['progress-bar', 'html:test-results/report.html', 'json:test-results/report.json']
  }
};
```

---

## 6. Windows Batch Script Alternative

Create `run-parallel.bat`:
```batch
@echo off
echo Running tests in parallel...

REM Start test 1
start "API Tests" npm test -- features/api-testing.feature

REM Start test 2
start "Login Tests" npm test -- features/login.feature

REM Start test 3
start "Dashboard Tests" npm test -- features/dashboard.feature

echo All tests started in separate windows
```

Run it:
```bash
.\run-parallel.bat
```

---

## 7. Practical Examples

### Example 1: Run All Tests, Then Generate Report
```powershell
# Run tests in parallel
.\run-parallel-tests.ps1 -Mode all

# Automatically generates combined Word report
```

### Example 2: Run UI Tests in Parallel (Headed Mode)
```powershell
# Open browser windows and run tests side-by-side
.\run-parallel-tests.ps1 -Mode ui -Headed
```

### Example 3: Run API + UI Tests Separately
```powershell
# API tests (fast, no UI)
$job1 = Start-Job { npm test -- features/api-testing.feature }

# UI tests (slower, with headed mode)
$job2 = Start-Job { 
    $env:HEADED = 'true'
    npm test -- features/complete-ecommerce-journey.feature
}

Wait-Job $job1, $job2
```

### Example 4: Monitor CPU While Running Parallel Tests
```powershell
# Run tests
$jobs = @(
    (Start-Job { npm test -- features/api-testing.feature }),
    (Start-Job { npm test -- features/login.feature })
)

# Monitor in real-time
while ($jobs.State -contains 'Running') {
    $cpu = (Get-WmiObject -Class Win32_Processor -ErrorAction SilentlyContinue | Measure-Object -Property LoadPercentage -Average).Average
    Write-Host "CPU: $cpu% | Running Jobs: $(@($jobs | Where {$_.State -eq 'Running'}).Count)" -ForegroundColor Cyan
    Start-Sleep -Seconds 1
}
```

---

## 📊 Performance Comparison

| Method | Execution Time | Best For |
|--------|---|---|
| **Sequential** | ~60 seconds | Debugging, simple runs |
| **PowerShell Jobs** | ~20 seconds (4 parallel) | Quick feedback, Windows-native |
| **npm-run-all** | ~15-20 seconds | Node.js projects |
| **Cucumber Parallel** | ~10-15 seconds (4 workers) | Heavy load, CI/CD |
| **Batch/Script** | ~15-20 seconds | Automation, scheduled runs |

---

## ⚡ Quick Start

### Fastest Way to Run All Tests in Parallel
```powershell
.\run-parallel-tests.ps1
```

### Monitor Parallel Execution
```powershell
# In one terminal, run tests
.\run-parallel-tests.ps1 -Mode all

# In another terminal, monitor
Get-Job | Select-Object Id, State, PSBeginTime
```

### Generate Report from Parallel Tests
```powershell
# Tests run in parallel automatically
.\run-parallel-tests.ps1 -Mode all

# Report generated automatically at end
# Located at: test-results/Test_Report.docx
```

---

## 🎯 Recommendations

1. **For Quick Testing**: Use `.\run-parallel-tests.ps1`
2. **For CI/CD Pipelines**: Use Cucumber parallel option
3. **For Development**: Use PowerShell Start-Job with monitoring
4. **For Production Reports**: Run all parallel, then generate Word report

---

## 📝 Notes

- Parallel execution can saturate CPU/network
- Limit to 4-8 parallel jobs (more = diminishing returns)
- Monitor test results separately per job
- Database/API conflicts possible if tests share resources
- Headed mode (-Headed) may interfere when running too many in parallel

