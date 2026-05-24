# Quick Reference - How to Run Files

## 🚀 Three Commands to Fix Screenshot Issue

### Command 1: Verify Screenshots Exist
```bash
node verify-screenshots.js
```
✅ **Check:** Are all screenshot files valid?  
⏱️ **Time:** 2 seconds  
📊 **Shows:** File count, sizes, validity status

---

### Command 2: Test Image Embedding
```bash
node test-image-embedding.js
```
✅ **Check:** Can images embed in Word?  
⏱️ **Time:** 3 seconds  
📁 **Creates:** `test-image-embedding.docx`

**Then open the file:**
```bash
start test-results\test-image-embedding.docx
```
If you see image → ✅ Good! If not → ❌ Need fix.

---

### Command 3: Generate Reports
```bash
npm run report:scenarios
```
✅ **Check:** Generate all per-scenario reports  
⏱️ **Time:** 10-15 seconds  
📁 **Creates:** Multiple `.docx` files with screenshots

---

## 🎯 Complete Workflow

```bash
# Step 1: Open Command Prompt (Windows)
Windows Key + R → type "cmd" → Enter

# Step 2: Go to project directory
cd C:\Users\Admin\JS_Playwright

# Step 3: Verify screenshots
node verify-screenshots.js

# Step 4: Test embedding
node test-image-embedding.js

# Step 5: View test result
start test-results\test-image-embedding.docx

# Step 6: Generate reports
npm run report:scenarios

# Step 7: View generated reports
dir test-results\*.docx

# Step 8: Open a report
start test-results\User_*.docx
```

---

## ⚡ Super Quick (One Line)

Run everything:
```bash
cd C:\Users\Admin\JS_Playwright && node verify-screenshots.js && node test-image-embedding.js && npm run report:scenarios && dir test-results\*.docx
```

---

## 📋 Expected Results

### ✅ Success
```
node verify-screenshots.js
→ ✅ All screenshot files are valid

node test-image-embedding.js
→ ✅ Test document created successfully!

npm run report:scenarios
→ ✅ Generated 3 scenario report(s)
```

### ❌ Issues
```
node verify-screenshots.js
→ Found 0 screenshots
→ Solution: Run tests first: npm run test:parallel
```

---

## 🔄 If You Already Have Test Results

Quick path:
```bash
cd C:\Users\Admin\JS_Playwright

# 1. Verify (2 sec)
node verify-screenshots.js

# 2. Test (3 sec)  
node test-image-embedding.js

# 3. Generate (10 sec)
npm run report:scenarios

# Done! Reports ready in test-results/
```

---

## 📁 File Locations

**After running these commands, check:**
```
test-results/
├── test-image-embedding.docx        ← From command 2
├── User_Registration_and_Login_*.docx  ← From command 3
├── E_Commerce_Product_Navigation_*.docx ← From command 3
└── screenshot-*.png                 ← Original screenshots
```

---

## ✅ Success Checklist

- [ ] `node verify-screenshots.js` → Shows ✅
- [ ] `node test-image-embedding.js` → Creates DOCX
- [ ] Open test DOCX → See image in Word
- [ ] `npm run report:scenarios` → Generates reports
- [ ] Open report DOCX → See screenshots at each step

---

## 🐛 If Something Doesn't Work

**Node not found:**
```bash
node --version  # Check if installed
# If error: Install from https://nodejs.org
```

**No screenshots:**
```bash
# Generate them first
npm run test:parallel:scenarios
# Then run verification
```

**Test DOCX doesn't have image:**
```bash
# Check docx library version
npm list docx
# Reinstall if needed
npm install docx@latest
```

**Reports are small (< 500 KB):**
```bash
# Check screenshot file sizes
dir test-results\screenshot-*.png

# If 0 size or few files, run tests again
npm run test:parallel:scenarios
```

---

## 💡 Tips

1. **Run in sequence** (don't skip steps)
2. **Check output** after each command
3. **Wait for completion** before next command
4. **Open test DOCX** to verify before generating all reports
5. **Check file sizes** to ensure images embedded

---

## 🎯 What Success Looks Like

### Command Output
```
✅ All screenshot files are valid and ready for embedding!
✅ Test document created successfully!
✅ Generated 3 scenario report(s)
```

### File Sizes
```
test-image-embedding.docx        2-5 MB  ✅
User_Registration_and_Login_*.docx  3-5 MB  ✅
```

### In Microsoft Word
```
Feature: Complete E-Commerce Journey
Scenario: User Registration and Login
Status: PASSED ✓

Step 1: ✓ PASS
Given the user launch "google"
[Screenshot image visible]  ✅

Step 2: ✓ PASS
And the user enters "Playwright"
[Screenshot image visible]  ✅
```

---

## 🚀 Ready to Go!

1. **Open Command Prompt:** `Windows Key + R` → `cmd` → `Enter`
2. **Type:** `cd C:\Users\Admin\JS_Playwright`
3. **Run:** `node verify-screenshots.js`
4. **Follow the checklist above**

That's it! 🎉
