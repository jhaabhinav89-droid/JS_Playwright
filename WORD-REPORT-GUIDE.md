# 📄 Word Report Generation Guide

## ✨ Features

Your Playwright test framework now generates **color-coded Word reports** for all test actions!

### 🎨 Color Highlighting by Action Type

| Action Type | Color | Used For |
|-------------|-------|----------|
| **Click** | 🟨 Yellow | Element click actions |
| **Fill/Type** | 🟩 Green | Text input, typing, entering values |
| **Wait** | 🟧 Orange | Wait/pause actions |
| **Validate** | 🩷 Pink | Assertions, validations, expectations |
| **Navigate** | 🟥 Red | Navigation, page launch, goto |
| **Hover** | 💗 Light Pink | Hover over elements |
| **Check** | 🟦 Sky Blue | Checkbox actions |
| **Press** | 🟪 Purple | Keyboard press actions |

---

## 🚀 How to Generate Word Reports

### Option 1: PowerShell Wrapper (Recommended)
```powershell
# Run tests and generate report (headed mode with highlights)
.\run-tests-with-report.ps1 -Mode headed

# Run tests with debug mode
.\run-tests-with-report.ps1 -Mode debug

# Run specific feature
.\run-tests-with-report.ps1 -Feature "features/api-testing.feature"
```

### Option 2: npm Commands
```bash
# Generate report from latest test results
npm run report:word

# Run all tests and generate report
npm run test:word

# Run tests in headed mode and generate report
npm run test:word:headed -- features/complete-ecommerce-journey.feature
```

### Option 3: Direct Script
```bash
# First run tests
npm test -- features/complete-ecommerce-journey.feature

# Then generate Word report
node scripts/generateWordReport.js
```

---

## 📊 What's in the Word Report?

### Summary Section
- Total scenarios (Passed/Failed)
- Total steps (Passed/Failed)
- Execution duration

### Color Legend
- Visual guide showing what each color represents
- Easy reference for action types

### Detailed Test Actions
For each scenario:
- ✓ Passed steps with green checkmark
- ✗ Failed steps with red X
- **Color-highlighted action names** by type
- Error messages (if any)

### Test Evidence
- Screenshots (on failure)
- Video recordings
- Detailed logs

---

## 📁 Finding Your Reports

Reports are saved in:
```
test-results/Test_Report.docx
```

### Quick Access
```bash
# Windows - Open in Word
start test-results/Test_Report.docx

# Or from PowerShell
Invoke-Item test-results/Test_Report.docx

# View all reports
ls test-results/
```

---

## 💡 Example Usage

### Run e-commerce test with report
```powershell
.\run-tests-with-report.ps1 -Mode headed -Feature "features/complete-ecommerce-journey.feature"
```

This will:
1. Launch Chrome browser (visible)
2. Run all test steps with yellow element highlighting
3. Generate color-coded Word report
4. Ask if you want to open the report

### Workflow
```bash
# 1. Run tests
$env:HEADED='true'; npm test -- features/complete-ecommerce-journey.feature

# 2. Generate report
node scripts/generateWordReport.js

# 3. Open report
start test-results/Test_Report.docx
```

---

## 🎯 Benefits

✅ **Visual Reference** - See exactly which actions performed in order
✅ **Color-Coded** - Quickly identify action types
✅ **Professional** - Share with stakeholders/team
✅ **Evidence** - Screenshots and videos included
✅ **Automated** - Generated automatically after each test run
✅ **Editable** - Customize the report in Microsoft Word

---

## 📝 Customization

### Modify Colors
Edit `scripts/generateWordReport.js`:
```javascript
const actionColors = {
  click: 'FFFF00',        // Yellow highlight (hex color)
  fill: '00FF00',         // Green highlight
  validate: 'FFC0CB',     // Pink highlight
  // Add or modify colors here
};
```

### Hex Color Reference
- `FFFF00` = Yellow
- `00FF00` = Green
- `FF0000` = Red
- `FFC0CB` = Pink
- `FFA500` = Orange
- `87CEEB` = Sky Blue
- `DDA0DD` = Plum

---

## ⚡ Quick Commands

```bash
# All tests + report (headed with highlights)
$env:HEADED='true'; npm test; node scripts/generateWordReport.js

# API tests only + report
npm test -- features/api-testing.feature; node scripts/generateWordReport.js

# Open latest report
start test-results/Test_Report.docx
```

---

## 🔍 Troubleshooting

**Report not found?**
- Ensure tests completed successfully
- Check `test-results/` folder exists
- Run tests first: `npm test`

**Word file won't open?**
- Try opening from file explorer directly
- Check file isn't corrupted
- Regenerate report

**Colors not showing?**
- Make sure Word/compatible app is used
- Try opening in Google Docs or LibreOffice

---

**Happy Testing! 🎉**
