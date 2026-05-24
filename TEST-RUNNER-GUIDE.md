# Quick Test Runner Guide

## 🚀 Easy Runner Script (Recommended)

### PowerShell (Windows)
```bash
# Run the interactive menu
.\run-tests.ps1
```

### Bash/Linux/Mac
```bash
bash ./run-tests.sh
```

---

## 📋 Command Line Quick Reference

### Run ALL Tests
```bash
# Headless (fast, no browser GUI)
npm test

# Headed (see browser, with element highlighting)
$env:HEADED='true'; npm test

# Debug mode (step through with DevTools)
$env:PWDEBUG='1'; npm test
```

### Run Specific Feature Files

#### API Testing
```bash
npm test -- features/api-testing.feature
$env:HEADED='true'; npm test -- features/api-testing.feature
```

#### Generic UI Examples
```bash
npm test -- features/generic-examples.feature
```

#### Login Tests
```bash
npm test -- features/login.feature
```

#### E-Commerce Journey
```bash
npm test -- features/complete-ecommerce-journey.feature
$env:HEADED='true'; npm test -- features/complete-ecommerce-journey.feature
```

### Run with Specific Browser

```bash
# Chromium
$env:BROWSER='chromium'; npm test

# Firefox
$env:BROWSER='firefox'; npm test

# WebKit (Safari)
$env:BROWSER='webkit'; npm test
```

### Run with Tags
```bash
npm test -- --tags @api
npm test -- --tags @ui
npm test -- --tags @critical
```

---

## 🎨 Features

✨ **Element Highlighting** - Automatically highlights elements in RED when actions are performed
- Works in headed mode only
- Visual feedback for debugging
- Automatic 1-second highlight duration

⚡ **Multiple Browsers** - Test on Chromium, Firefox, or WebKit

🐛 **Debug Mode** - Step through tests with DevTools (PWDEBUG=1)

📹 **Screenshots & Videos** - Automatic on failure

📊 **HTML Reports** - Beautiful test results in `test-results/report.html`

---

## 📦 Setup

### Install Browsers (First Time)
```bash
npx playwright install
```

### Install Dependencies
```bash
npm install
```

---

## 📝 Environment Variables

| Variable | Values | Example |
|----------|--------|---------|
| `HEADED` | true/false | `$env:HEADED='true'` |
| `PWDEBUG` | 0/1 | `$env:PWDEBUG='1'` |
| `BROWSER` | chromium/firefox/webkit | `$env:BROWSER='firefox'` |
| `PARALLEL` | 1-N | `$env:PARALLEL='4'` |

---

## 🎯 Execution Examples

```bash
# Test Google search with highlighting
$env:HEADED='true'; npm test -- features/complete-ecommerce-journey.feature

# Run API tests headless (fast)
npm test -- features/api-testing.feature

# Debug a specific test with browser visible
$env:HEADED='true'; $env:PWDEBUG='1'; npm test -- features/login.feature

# Run all tests with Firefox
$env:BROWSER='firefox'; npm test
```

---

## 📁 Test Files

- `features/api-testing.feature` - API endpoint testing
- `features/generic-examples.feature` - Generic UI automation examples
- `features/login.feature` - Login workflow tests
- `features/complete-ecommerce-journey.feature` - Full e-commerce flow
- `features/dashboard.feature` - Dashboard tests
- `features/generic.feature` - More UI examples

---

## 🔍 View Results

After running tests:

```bash
# Open HTML report
start test-results/report.html

# View JSON results
cat test-results/report.json

# Check screenshots
ls test-results/screenshots/
```

---

**Need Help?** Run the interactive menu: `.\run-tests.ps1`
