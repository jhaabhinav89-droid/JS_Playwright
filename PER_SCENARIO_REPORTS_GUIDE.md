# Per-Scenario Report Generation Guide

## Overview
The framework now generates **separate Word reports for each scenario** with step-level screenshot attachments and pass/fail status indicators.

## Features

### 1. **Per-Scenario Report Generation**
- Each scenario gets its own `.docx` file
- Format: `{ScenarioName}_{YYYY-MM-DD}_{HH-MM-SS}_{Pass|Fail}.docx`
- Example: `User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx`

### 2. **Step-Level Details**
Each step in the report includes:
- ✓ Step number (1, 2, 3, ...)
- ✓ Pass/Fail status indicator
- ✓ Step text with action-type highlighting
- ✓ Error message (if failed)
- ✓ Screenshot for that step

### 3. **Color-Coded Action Highlighting**
Actions are highlighted by type:
- **Click** → Yellow (#FFFF00)
- **Fill/Type** → Green (#00FF00)
- **Wait** → Orange (#FFA500)
- **Validation** → Pink (#FFC0CB)
- **Navigation/Launch** → Red (#FF0000)
- **Hover** → Light Pink (#FFB6C1)
- **Check** → Sky Blue (#87CEEB)
- **Press** → Plum (#DDA0DD)
- **Select** → Light Green (#90EE90)
- **Screenshot** → Lavender (#E6E6FA)

### 4. **Screenshot Integration**
- Screenshots are embedded directly in the Word document
- No external file references - fully portable
- Screenshots appear immediately after each step
- Images use Buffer for reliable embedding (fixes "[Screenshot not found]" error)

### 5. **Parallel Execution Support**
- When running multiple scenarios in parallel, each gets a separate report
- Timestamps prevent filename collisions
- Reports are generated independently

## Usage

### Generate Reports After Tests
```bash
npm run report:scenarios
```

### Run Tests and Generate Per-Scenario Reports
```bash
npm run test:parallel:scenarios
```

### Run Tests in Headed Mode and Generate Reports
```bash
npm run test:parallel:scenarios:headed
```

## Commands Reference

| Command | Description |
|---------|-------------|
| `npm run report:scenarios` | Generate reports from existing test results |
| `npm run test:parallel:scenarios` | Run parallel tests and generate per-scenario reports |
| `npm run test:parallel:scenarios:headed` | Run parallel tests in headed mode with reports |
| `npm run test:parallel:report` | Run parallel tests and generate combined report |
| `npm run report:word` | Generate combined Test_Report.docx |

## Report Structure

### Document Layout
```
┌─────────────────────────────────────┐
│      Feature Name (Heading 1)       │
├─────────────────────────────────────┤
│     Scenario Name (Heading 2)       │
├─────────────────────────────────────┤
│   Generated: [Date/Time] (Center)   │
├─────────────────────────────────────┤
│   Status: PASSED/FAILED (Color)     │
├─────────────────────────────────────┤
│ Step-by-Step Execution (Heading 2)  │
├─────────────────────────────────────┤
│                                     │
│  1. ✓ PASS                          │
│  [Step text with highlighting]      │
│  Screenshot:                        │
│  [Embedded image]                   │
│                                     │
│  2. ✓ PASS                          │
│  [Step text with highlighting]      │
│  Screenshot:                        │
│  [Embedded image]                   │
│                                     │
└─────────────────────────────────────┘
```

## Technical Details

### Screenshot Embedding
```javascript
// Images are read as Buffer and embedded directly
const imageBuffer = fs.readFileSync(imagePath);
new Image({
  buffer: imageBuffer,
  transformation: { width: 550, height: 350 }
})
```

### Dynamic Filename Generation
```javascript
// Format: ScenarioName_YYYY-MM-DD_HH-MM-SS_Pass/Fail.docx
// Example: User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx
```

### Report Generation
1. Test runner executes scenarios
2. Cucumber captures step results in `test-results/report.json`
3. AfterStep hook captures screenshot after each passed step
4. After step completion, report generator runs:
   - Reads `report.json` for scenario data
   - Collects all screenshots from `test-results/`
   - Creates one Word document per scenario
   - Embeds screenshots and step details
   - Saves to `test-results/` with dynamic filename

## File Locations

- **Test Results**: `test-results/report.json`
- **Screenshots**: `test-results/screenshot-*.png`
- **Generated Reports**: `test-results/*.docx`
- **Report Generator Script**: `scripts/generatePerScenarioReports.js`

## Troubleshooting

### Reports Show "[Image not available]"
- **Cause**: Screenshot files were not created before report generation
- **Fix**: Ensure AfterStep hook is properly capturing screenshots
- **Check**: Verify `test-results/` contains `.png` files

### Reports Not Generated
- **Cause**: `report.json` not found
- **Fix**: Run tests first with `npm run test:parallel`
- **Check**: Verify `test-results/report.json` exists and is valid JSON

### Wrong Screenshot Count
- **Cause**: Screenshots captured but not mapped to correct step
- **Fix**: Verify AfterStep hook runs after each step
- **Check**: Count screenshots in `test-results/` vs. steps in scenario

## Integration with CI/CD

```yaml
# GitHub Actions example
- name: Run parallel tests with reports
  run: npm run test:parallel:scenarios

- name: Upload test reports
  if: always()
  uses: actions/upload-artifact@v2
  with:
    name: test-reports
    path: test-results/*.docx
```

## Key Files Modified/Created

- ✓ `scripts/generatePerScenarioReports.js` - Main report generation script
- ✓ `features/support/hooks.js` - Enhanced AfterStep hook
- ✓ `scripts/generateWordReport.js` - Fixed Image buffer handling
- ✓ `package.json` - Added 3 new npm scripts

## Next Steps

1. **Run tests**: `npm run test:parallel`
2. **Generate reports**: `npm run report:scenarios`
3. **Check `test-results/`** for generated `.docx` files
4. **Open reports** in Microsoft Word to review

---

For more details, see:
- [PARALLEL_EXECUTION_UPDATED.md](./PARALLEL_EXECUTION_UPDATED.md) - Parallel execution setup
- [REPORT_FIX_GUIDE.md](./REPORT_FIX_GUIDE.md) - Report generation troubleshooting
- [TEST_REPORT_README.md](./TEST_REPORT_README.md) - Report generation overview
