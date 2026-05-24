# How to Run Screenshot Verification & Testing Files

## Quick Start - 3 Simple Steps

### Step 1: Verify Screenshots Exist
```bash
cd C:\Users\Admin\JS_Playwright
node verify-screenshots.js
```

**What it does:**
- Checks if screenshot files exist in `test-results/`
- Shows file sizes
- Verifies file integrity
- Shows path resolution test

**Expected output:**
```
Found 20+ screenshot(s)
✅ All screenshot files are valid and ready for embedding!
```

---

### Step 2: Test Image Embedding
```bash
cd C:\Users\Admin\JS_Playwright
node test-image-embedding.js
```

**What it does:**
- Creates a test Word document
- Embeds the first screenshot from your test run
- Saves as `test-image-embedding.docx`

**Expected output:**
```
✅ Test document created successfully!
   File: test-image-embedding.docx
   Size: 2-5 MB

   Open this file to verify image embedding works.
```

**Then open the test file:**
```bash
start test-results\test-image-embedding.docx
```

If you see the screenshot image in Word → ✅ Images embed correctly!

---

### Step 3: Generate Reports
```bash
cd C:\Users\Admin\JS_Playwright
npm run report:scenarios
```

**What it does:**
- Generates per-scenario Word reports
- Embeds all screenshots
- Names them with timestamp: `ScenarioName_YYYY-MM-DD_HH-MM-SS_Pass.docx`

**Expected output:**
```
✓ Report generated: User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx
✓ Report generated: E_Commerce_Product_Navigation_2026-05-24_22-31-45_Pass.docx
✓ Report generated: API_Basic_GET_Request_2026-05-24_22-32-01_Pass.docx

✅ Generated 3 scenario report(s)
```

---

## Complete Step-by-Step Guide

### Option 1: Run All Commands Manually (Best for Testing)

**1. Open Command Prompt (Windows)**
```
Press: Windows Key + R
Type: cmd
Press: Enter
```

**2. Navigate to project directory**
```bash
cd C:\Users\Admin\JS_Playwright
```

**3. Verify screenshots**
```bash
node verify-screenshots.js
```

Wait for output. Should show: `✅ All screenshot files are valid`

**4. Test image embedding**
```bash
node test-image-embedding.js
```

Wait for output. Should show: `✅ Test document created successfully!`

**5. Open test document**
```bash
start test-results\test-image-embedding.docx
```

Check in Microsoft Word if screenshot is visible. If yes ✅, proceed to step 6.

**6. Generate per-scenario reports**
```bash
npm run report:scenarios
```

Wait for completion (usually 10-15 seconds).

**7. Check generated reports**
```bash
dir test-results\*.docx
```

Should show multiple `.docx` files (one per scenario).

**8. Open a generated report**
```bash
start test-results\User_Registration_and_Login_*.docx
```

Check if screenshots are visible. If yes ✅ → Issue is fixed!

---

### Option 2: Run All in One Command (Quick Check)

```bash
cd C:\Users\Admin\JS_Playwright && node verify-screenshots.js && node test-image-embedding.js && npm run report:scenarios && dir test-results\*.docx
```

This runs all 4 commands in sequence.

---

### Option 3: Create a Batch File (Easy Re-run)

Create file: `C:\Users\Admin\JS_Playwright\check-screenshots.bat`

```batch
@echo off
echo ==========================================
echo Screenshot Verification & Report Generation
echo ==========================================
echo.
echo Step 1: Verify screenshots...
node verify-screenshots.js
pause
echo.
echo Step 2: Test image embedding...
node test-image-embedding.js
pause
echo.
echo Step 3: Generate per-scenario reports...
npm run report:scenarios
pause
echo.
echo Step 4: Listing generated reports...
dir test-results\*.docx
pause
echo.
echo Done! Open test-results folder to see reports.
explorer test-results
```

Then run it by double-clicking: `check-screenshots.bat`

---

## File Details

### `verify-screenshots.js`
**Purpose:** Check if screenshot files are valid  
**Command:** `node verify-screenshots.js`  
**Time:** ~2 seconds  
**Output:**
- List of all screenshots found
- File sizes
- Validity status
- Path resolution test

**Success Indicator:**
```
✅ All screenshot files are valid and ready for embedding!
```

---

### `test-image-embedding.js`
**Purpose:** Test if images embed in Word documents  
**Command:** `node test-image-embedding.js`  
**Time:** ~3 seconds  
**Output:**
- Finds first screenshot
- Creates test Word document
- Shows file size
- Confirms creation

**Success Indicator:**
```
✅ Test document created successfully!
   File: test-image-embedding.docx
   Size: 2-5 MB
```

**Then open:** `test-results\test-image-embedding.docx`

If you see image → ✅ Embedding works!

---

### `npm run report:scenarios`
**Purpose:** Generate per-scenario Word reports  
**Command:** `npm run report:scenarios`  
**Time:** ~10-15 seconds  
**Output:**
- Progress: "✓ Report generated: ..."
- Summary: "✅ Generated X scenario report(s)"

**Success Indicator:**
```
✅ Generated 3 scenario report(s)
📁 Reports saved in: C:\Users\Admin\JS_Playwright\test-results
```

---

## Troubleshooting: If Commands Don't Work

### Issue 1: "node: command not found"
**Solution:**
```bash
# Check Node.js is installed
node --version

# If not installed, install from: https://nodejs.org
```

---

### Issue 2: "No screenshots found"
**Solution:**
```bash
# Run tests first to generate screenshots
npm run test:parallel:scenarios

# Then run verification
node verify-screenshots.js
```

---

### Issue 3: Test document not created
**Solution:**
```bash
# Check Node.js version
node --version  # Should be v14+

# Reinstall dependencies
npm install

# Try again
node test-image-embedding.js
```

---

### Issue 4: Reports show "No test data"
**Solution:**
```bash
# Make sure test results exist
dir test-results\report.json

# Run tests
npm run test:parallel

# Then generate reports
npm run report:scenarios
```

---

## Full Workflow

### If You Haven't Run Tests Yet

```bash
# 1. Navigate to project
cd C:\Users\Admin\JS_Playwright

# 2. Run tests (creates screenshots and report.json)
npm run test:parallel:scenarios

# 3. Verify screenshots
node verify-screenshots.js

# 4. Test image embedding
node test-image-embedding.js

# 5. View test result
start test-results\test-image-embedding.docx

# 6. Generate final reports
npm run report:scenarios

# 7. View final reports
dir test-results\*.docx
start test-results\User_*.docx
```

### If You Already Have Test Results

```bash
# 1. Navigate to project
cd C:\Users\Admin\JS_Playwright

# 2. Verify existing screenshots
node verify-screenshots.js

# 3. Test image embedding
node test-image-embedding.js

# 4. Generate reports
npm run report:scenarios

# 5. View reports
start test-results\User_*.docx
```

---

## What Each File Does

| File | Command | Purpose | Time | Input | Output |
|------|---------|---------|------|-------|--------|
| `verify-screenshots.js` | `node verify-screenshots.js` | Check screenshot files | 2s | `test-results/*.png` | File list & sizes |
| `test-image-embedding.js` | `node test-image-embedding.js` | Test image embedding | 3s | First screenshot | `test-image-embedding.docx` |
| `npm run report:scenarios` | `npm run report:scenarios` | Generate reports | 10s | `report.json` + screenshots | `*.docx` files |

---

## Expected Output at Each Step

### Step 1: `node verify-screenshots.js`
```
Found 20+ screenshot(s)

✅ screenshot-1779633665786.png     2.1 MB
✅ screenshot-1779633666901.png     2.0 MB
✅ screenshot-1779633666921.png     2.2 MB
... more files ...

SUMMARY
Total screenshots: 178
Valid (> 1 KB):   178 ✅
Invalid:          0 ❌
Total size:       350.45 MB

✅ All screenshot files are valid and ready for embedding!
```

### Step 2: `node test-image-embedding.js`
```
Testing image embedding...

Found screenshot: screenshot-1779633665786.png
Full path: C:\Users\Admin\JS_Playwright\test-results\screenshot-1779633665786.png
File exists: true
File size: 2138458 bytes

✅ Test document created successfully!
   File: test-image-embedding.docx
   Size: 2500123 bytes

   Open this file to verify image embedding works.
```

### Step 3: `npm run report:scenarios`
```
✓ Report generated: User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx
✓ Report generated: E_Commerce_Product_Navigation_2026-05-24_22-31-45_Pass.docx
✓ Report generated: API_Basic_GET_Request_2026-05-24_22-32-01_Pass.docx

✅ Generated 3 scenario report(s)
📁 Reports saved in: C:\Users\Admin\JS_Playwright\test-results
```

---

## Success Checklist

- [ ] `node verify-screenshots.js` → Shows ✅ valid files
- [ ] `node test-image-embedding.js` → Creates test DOCX successfully
- [ ] Open `test-image-embedding.docx` → See image visible in Word
- [ ] `npm run report:scenarios` → Generates multiple DOCX files
- [ ] `dir test-results\*.docx` → Shows large files (2-10 MB each)
- [ ] Open report DOCX → See screenshots at each step

If all checkmarks ✅ → **Issue is FIXED!**

---

## Quick Command Reference

```bash
# Navigate to project
cd C:\Users\Admin\JS_Playwright

# Verify screenshots exist and are valid
node verify-screenshots.js

# Test image embedding works
node test-image-embedding.js

# Generate per-scenario reports
npm run report:scenarios

# View generated reports
dir test-results\*.docx

# Open a report in Word
start test-results\User_Registration_and_Login_*.docx
```

---

## Windows Command Prompt vs PowerShell

### Command Prompt (CMD)
```bash
cd C:\Users\Admin\JS_Playwright
node verify-screenshots.js
```

### PowerShell
```powershell
cd C:\Users\Admin\JS_Playwright
node verify-screenshots.js
```

Both work the same for these commands.

---

**Ready to run!** 🚀

1. Open Command Prompt
2. Run: `cd C:\Users\Admin\JS_Playwright`
3. Run: `node verify-screenshots.js`
4. If successful, continue with testing and report generation
