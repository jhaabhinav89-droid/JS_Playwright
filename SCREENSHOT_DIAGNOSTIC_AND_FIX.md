# Screenshot Embedding - Diagnostic & Fix

## ⚡ Quick Fix Steps

### Step 1: Run Diagnostic
```bash
cd C:\Users\Admin\JS_Playwright
node diagnose-image-embedding.js
```

This tests which Image parameter works with your docx version.

### Step 2: Check Output
Look for: `✅ Working methods: ...`

This shows which approach works (path, buffer, or data).

### Step 3: Generate Reports
```bash
npm run report:scenarios
```

### Step 4: Verify
```bash
start test-results\test-image-embedding.docx
```

If you see image → ✅ Fixed! If not → See troubleshooting below.

---

## 🔍 Understanding the Approaches

### Approach 1: `path` Parameter (File Path)
```javascript
new Image({
  path: '/absolute/path/to/image.png',
  transformation: { width: 550, height: 350 }
})
```
✅ **Pros:** Direct file reference  
❌ **Cons:** May not work with some docx versions

---

### Approach 2: `buffer` Parameter (Buffer Object)
```javascript
const imageBuffer = fs.readFileSync(imagePath);
new Image({
  buffer: imageBuffer,
  transformation: { width: 550, height: 350 }
})
```
✅ **Pros:** Works with most versions  
❌ **Cons:** Memory overhead for large images

---

### Approach 3: `data` Parameter (Base64 String)
```javascript
const imageBuffer = fs.readFileSync(imagePath);
const base64String = imageBuffer.toString('base64');
new Image({
  data: base64String,
  transformation: { width: 550, height: 350 }
})
```
✅ **Pros:** Universal compatibility  
❌ **Cons:** String size overhead

---

## 📊 Current Implementation

Updated code now uses **Approach 3 (data/base64)** which is most compatible:

```javascript
function createImageParagraph(imagePath) {
  const imageData = fs.readFileSync(imagePath);
  const base64String = imageData.toString('base64');
  
  return new Paragraph({
    children: [
      new Image({
        data: base64String,  // ← Using base64
        transformation: { width: 550, height: 350 }
      })
    ]
  });
}
```

---

## 🚀 How to Run

### Step 1: Diagnose (Find What Works)
```bash
node diagnose-image-embedding.js
```

**Output will create test files:**
- `test-path-param.docx` (if path parameter works)
- `test-buffer-param.docx` (if buffer parameter works)
- `test-data-param.docx` (if data parameter works)

**Open these files in Word to see which has images.**

### Step 2: Check Generated Test Files
```bash
dir test-results\test-*.docx
```

Open each one:
```bash
start test-results\test-path-param.docx
start test-results\test-buffer-param.docx
start test-results\test-data-param.docx
```

### Step 3: Verify Which One Has Image
- ✅ If you see image → That approach works
- ❌ If blank/text only → That approach doesn't work

### Step 4: Use Working Approach
Once you know which works, update the code to use that approach.

---

## 🐛 Troubleshooting

### Issue 1: All Test Files Are Empty
**Cause:** docx library version mismatch  
**Fix:**
```bash
npm install docx@latest
npm install
node diagnose-image-embedding.js
```

### Issue 2: Test Files Are Very Small (< 100 KB)
**Cause:** Images not embedded, only text stored  
**Fix:** Check that screenshot files are valid PNG
```bash
# Check file size
dir test-results\screenshot-*.png | head -5

# Should show files > 1 KB
```

### Issue 3: "Image not found" Error
**Cause:** Screenshot files missing  
**Fix:** Run tests first
```bash
npm run test:parallel:scenarios
```

### Issue 4: Wrong docx Library Version
**Check version:**
```bash
npm list docx
```

If version < 8.0, upgrade:
```bash
npm install docx@9.6.1
npm install
```

---

## ✅ Success Checklist

- [ ] Run: `node diagnose-image-embedding.js`
- [ ] See: `✅ Working methods: ...`
- [ ] Check: At least one test-*.docx file has image
- [ ] Open test file in Word → See screenshot
- [ ] Run: `npm run report:scenarios`
- [ ] Check: Reports generated (2-10 MB each)
- [ ] Open report in Word → See screenshots at each step

---

## 📝 What Each Diagnostic Test Does

### Test 1: `path` Parameter
- Uses direct file path
- Fastest if it works
- Most direct approach

### Test 2: `buffer` Parameter
- Reads file into memory Buffer
- Medium compatibility
- Good for most cases

### Test 3: `data` Parameter (Base64)
- Converts file to base64 string
- Most compatible
- Current implementation

---

## 🔧 Manual Implementation

If diagnostic shows working method, update code:

**If `data` parameter works (current approach):**
```javascript
const imageBuffer = fs.readFileSync(imagePath);
const base64String = imageBuffer.toString('base64');
new Image({ data: base64String, transformation: {...} })
```

**If `buffer` parameter works:**
```javascript
const imageBuffer = fs.readFileSync(imagePath);
new Image({ buffer: imageBuffer, transformation: {...} })
```

**If `path` parameter works:**
```javascript
new Image({ path: absolutePath, transformation: {...} })
```

---

## 📊 Expected Output

### Diagnostic Success
```
🔍 Diagnosing Image Embedding Approaches...

docx version: 9.6.1

Test image: screenshot-1779642859508.png
Size: 2138458 bytes

Test 1: Using path parameter...
❌ Failed: path is not a valid Image parameter

Test 2: Using buffer parameter...
✅ Success! File size: 2458963 bytes

Test 3: Using data parameter (base64)...
✅ Success! File size: 2864571 bytes

SUMMARY
Working methods: buffer, data

Use this in code: new Image({ buffer: ... })

Test files created:
  - test-buffer-param.docx
  - test-data-param.docx
```

### Report Generation Success
```
✓ Report generated: User_Registration_and_Login_2026-05-24_22-31-29_Pass.docx
✓ Report generated: E_Commerce_Product_Navigation_2026-05-24_22-31-45_Pass.docx
✓ Report generated: API_Basic_GET_Request_2026-05-24_22-32-01_Pass.docx

✅ Generated 3 scenario report(s)
```

---

## 🎯 Quick Commands

```bash
# Diagnose which approach works
node diagnose-image-embedding.js

# Test image embedding
node test-image-embedding.js

# Generate reports
npm run report:scenarios

# Verify report files
dir test-results\*.docx

# Open report in Word
start test-results\User_*.docx
```

---

**Status**: Diagnostic tool provided + code updated to use base64 (most compatible)  
**Next**: Run diagnostic to verify which approach works, then confirm reports embed images properly
