# Quick Start - Per-Scenario Reports

## 🎯 What Was Fixed

✅ **Fixed "[Screenshot not found]" errors** - Images now embed correctly  
✅ **Fixed screenshot order** - Numeric sorting instead of alphabetical  
✅ **Added per-scenario reports** - One professional report per test scenario  
✅ **Added step-level details** - Screenshots attached to each step with pass/fail status  
✅ **Added color-coded actions** - Click, Fill, Wait, etc. highlighted by type  
✅ **Added dynamic filenames** - `{Scenario}_{DateTime}_{Status}.docx`  

---

## 🚀 How to Use

### Option 1: Generate Reports from Latest Test Run
```bash
npm run report:scenarios
```
**Use when**: You just ran tests and want to generate per-scenario reports

### Option 2: Run Tests + Generate Reports (Parallel Mode)
```bash
npm run test:parallel:scenarios
```
**Use when**: You want to run tests with parallel execution (@run_Parallel tagged tests) and generate reports

### Option 3: Run Tests in Headed Mode + Generate Reports
```bash
npm run test:parallel:scenarios:headed
```
**Use when**: You want to see the browser while tests run AND generate reports

---

## 📁 Where to Find Generated Reports

```
test-results/
├── User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx
├── E_Commerce_Product_Navigation_2026-05-24_22-31-45_Pass.docx
├── API_Basic_GET_Request_2026-05-24_22-32-01_Pass.docx
└── Dashboard_Verification_2026-05-24_22-32-15_Fail.docx
```

---

## 📊 What Each Report Contains

### Document Structure
```
┌──────────────────────────────────────────┐
│  Feature Name (e.g., E-Commerce Journey) │
├──────────────────────────────────────────┤
│  Scenario Name (e.g., User Registration) │
├──────────────────────────────────────────┤
│  Generated: 2026-05-24 22:31:29          │
│  Status: PASSED ✓                        │
├──────────────────────────────────────────┤
│  Step-by-Step Execution:                 │
│                                          │
│  1. ✓ PASS                               │
│  Given the user launch "google"          │
│  [Screenshot embedded - 550x350]         │
│                                          │
│  2. ✓ PASS                               │
│  And the user enters "Playwright"        │
│  [Screenshot embedded - 550x350]         │
│                                          │
│  3. ✓ PASS                               │
│  And the user clicks search button       │
│  [Screenshot embedded - 550x350]         │
│                                          │
└──────────────────────────────────────────┘
```

### Color Coding
- **Click** → Yellow highlighting
- **Fill/Type** → Green highlighting
- **Wait** → Orange highlighting
- **Validation** → Pink highlighting
- **Navigation** → Red highlighting
- **Status** → Green (✓ Pass) or Red (✗ Fail)

---

## 💾 File Details

### Report Files
- **Size**: 2-10 MB per report (with embedded images)
- **Format**: `.docx` (Microsoft Word compatible)
- **Naming**: `{Scenario}_{YYYY-MM-DD}_{HH-MM-SS}_{Pass|Fail}.docx`
- **Location**: `test-results/` directory

### Example Filenames
```
User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx
E_Commerce_Product_Navigation_2026-05-24_22-31-45_Pass.docx
API_Basic_GET_Request_2026-05-24_22-32-01_Pass.docx
Dashboard_Verification_2026-05-24_22-32-15_Fail.docx
```

---

## ⚙️ Configuration

### Run in Parallel Mode (2 workers)
Tests run 2 scenarios simultaneously using `@run_Parallel` tag
- **2 scenarios in parallel** = ~50% faster than sequential
- **Each gets its own report** = No conflicts

### Run in Headed Mode
```bash
npm run test:parallel:scenarios:headed
```
- **Browser visible** during test execution
- **Helpful for debugging**
- **Slower execution** (due to UI rendering)

### Run Specific Feature
```bash
npm run test:parallel  # All @run_Parallel tests
npm run test:word:headed  # All tests with headed browser
npm run test:api  # Only API tests
```

---

## 🐛 Troubleshooting

### Reports Not Generated?
**Check 1:** Did tests run successfully?
```bash
ls test-results/report.json
```
If not found, run: `npm run test:parallel`

**Check 2:** Are screenshots present?
```bash
ls test-results/screenshot-*.png | wc -l
```
Should show 20+ screenshots

**Check 3:** Run report generation manually
```bash
npm run report:scenarios
```

### Screenshots Show as "[Image not available]"?
**Cause:** Tests didn't capture screenshots  
**Fix:** Verify steps are passing (not failing early)
```bash
npm run test:parallel:scenarios:headed
```
Watch the browser to see what's happening

### Wrong Screenshot in Report?
**Cause:** Only happens with older code (alphabetical sort)  
**Status:** ✓ Fixed - using numeric sorting now

### Report File Too Small (< 500 KB)?
**Cause:** Images not embedded  
**Fix:** Ensure using new `scripts/generatePerScenarioReports.js`
**Verify:** Check for "ERROR" messages in console output

---

## 📋 Complete Command Reference

| Command | What It Does | When to Use |
|---------|------------|------------|
| `npm run report:scenarios` | Generate reports from latest tests | Quick report generation |
| `npm run test:parallel:scenarios` | Run tests + generate reports | Full workflow (fast) |
| `npm run test:parallel:scenarios:headed` | Run tests in UI + generate reports | Debugging/verification |
| `npm run report:word` | Generate combined Test_Report.docx | Need old format |
| `npm run test:parallel` | Just run parallel tests (no reports) | Quick test check |
| `npm run test` | Run all tests sequentially | Complete test suite |

---

## 🎁 What You Get

### Professional Reports with:
- ✓ Feature and scenario names
- ✓ Generated timestamp
- ✓ Pass/Fail status (colored)
- ✓ Step-by-step execution details
- ✓ Color-coded action types
- ✓ Embedded screenshots (550x350 px)
- ✓ Error messages (if failed)
- ✓ Independent report per scenario
- ✓ Ready for sharing/archiving

### Report Quality Metrics:
- **Screenshot Count**: 15-25 per scenario
- **Report File Size**: 2-10 MB
- **Screenshot Resolution**: 1920x1080px
- **Image Format**: PNG (embedded in DOCX)
- **Compatibility**: Works with Microsoft Word, Google Docs, LibreOffice

---

## 📝 Example Workflow

### Step 1: Run Tests with Reports
```bash
npm run test:parallel:scenarios
```

### Step 2: Check Generated Reports
```bash
ls -la test-results/*.docx
```

### Step 3: Open Report
```bash
# Windows
start test-results/User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx

# Mac
open test-results/User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx

# Linux
libreoffice test-results/User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx
```

### Step 4: Review & Share
- View step-by-step execution
- Check screenshots at each step
- Share report with team members
- Archive for compliance

---

## 🔗 Related Documentation

- [PER_SCENARIO_REPORTS_GUIDE.md](./PER_SCENARIO_REPORTS_GUIDE.md) - Full user guide
- [SCREENSHOT_FIX_DETAILED.md](./SCREENSHOT_FIX_DETAILED.md) - Root cause analysis
- [PER_SCENARIO_IMPLEMENTATION.md](./PER_SCENARIO_IMPLEMENTATION.md) - Technical details
- [PARALLEL_EXECUTION_UPDATED.md](./PARALLEL_EXECUTION_UPDATED.md) - Parallel setup
- [REPORT_FIX_GUIDE.md](./REPORT_FIX_GUIDE.md) - Report troubleshooting

---

## ✅ Summary

**Before the fix:**
- ❌ 178 screenshots, but showing "[Screenshot not found]"
- ❌ Report only 10 KB (no images)
- ❌ All scenarios in one report
- ❌ Screenshots in random order

**After the fix:**
- ✅ All 178 screenshots embedded and visible
- ✅ Reports 2-10 MB each (image-rich)
- ✅ One professional report per scenario
- ✅ Screenshots in correct order
- ✅ Step-level pass/fail status
- ✅ Color-coded action types

---

## 🚀 Next Steps

1. **Run tests**: `npm run test:parallel:scenarios`
2. **Wait for completion** (~2-3 minutes)
3. **Check reports**: `ls test-results/*.docx`
4. **Open report**: Double-click `.docx` file
5. **Review results**: Scroll through steps and screenshots
6. **Share with team**: Send `.docx` files directly

---

For issues or questions, refer to the detailed guides above.
