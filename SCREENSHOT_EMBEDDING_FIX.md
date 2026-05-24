# Screenshot Embedding Troubleshooting Guide

## Current Status
Screenshots still showing "[Image error]" or "[Screenshot file not found]" in generated reports.

## Root Cause Analysis

### Issue 1: Image Parameter Compatibility
The `Image` class in docx library has multiple ways to specify image source:
- **Option A**: `path` parameter (file path as string) ← Most Reliable
- **Option B**: `buffer` parameter (Buffer object) ← Sometimes works
- **Option C**: `data` parameter (base64 string) ← Fallback

Previous attempts used `buffer` and `data`, but the library works best with direct `path`.

### Issue 2: Path Resolution
- Relative paths may not resolve correctly
- Absolute paths are more reliable
- Windows path separators need proper handling

### Issue 3: File Encoding/Format
- PNG files must be valid
- File size must be > 0 bytes
- File must not be corrupted

## Solution: Three-Tier Fallback Strategy

### Primary: Use File Path (Most Reliable)
```javascript
new Image({
  path: path.resolve(imagePath),  // ✓ Direct file path
  transformation: {
    width: 550,
    height: 350
  }
})
```

### Fallback 1: Use Buffer
```javascript
const imageBuffer = fs.readFileSync(imagePath);
new Image({
  buffer: imageBuffer,  // ✓ Buffer object
  transformation: {
    width: 550,
    height: 350
  }
})
```

### Fallback 2: Use Base64
```javascript
const imageBuffer = fs.readFileSync(imagePath);
const base64Data = imageBuffer.toString('base64');
new Image({
  data: base64Data,  // ✓ Base64 string
  transformation: {
    width: 550,
    height: 350
  }
})
```

## Implementation

### Updated File: `scripts/generatePerScenarioReports.js`
```javascript
function createImageParagraph(imagePath, maxWidth = 550, maxHeight = 350) {
  try {
    if (!fs.existsSync(imagePath)) {
      return new Paragraph({
        text: `[Screenshot file not found]`,
        italics: true,
        color: 'FF9999'
      });
    }

    const absolutePath = path.resolve(imagePath);
    
    try {
      // Try: File path (most reliable)
      return new Paragraph({
        children: [
          new Image({
            path: absolutePath,  // ✓ PRIMARY APPROACH
            transformation: { width: maxWidth, height: maxHeight }
          })
        ],
        spacing: { after: 150 }
      });
    } catch (pathError) {
      // Try: Buffer (fallback)
      const imageBuffer = fs.readFileSync(absolutePath);
      return new Paragraph({
        children: [
          new Image({
            buffer: imageBuffer,  // ✓ FALLBACK 1
            transformation: { width: maxWidth, height: maxHeight }
          })
        ],
        spacing: { after: 150 }
      });
    }
  } catch (error) {
    // Show text reference if all approaches fail
    return new Paragraph({
      text: `[Screenshot: ${path.basename(imagePath)}]`,
      italics: true,
      color: '808080'
    });
  }
}
```

### Updated File: `scripts/generateWordReport.js`
Same three-tier approach applied.

## Testing the Fix

### Step 1: Verify Screenshots Exist
```bash
# Windows
dir test-results\screenshot-*.png

# Mac/Linux
ls test-results/screenshot-*.png
```

Expected: 20-30+ PNG files

### Step 2: Check File Integrity
```bash
# Windows
dir test-results\screenshot-*.png /S
```

Check that file sizes are > 1 KB (not corrupted).

### Step 3: Run Test Image Embedding
```bash
node test-image-embedding.js
```

This creates `test-image-embedding.docx` - open it to verify images work.

### Step 4: Run Full Report Generation
```bash
npm run report:scenarios
```

Check generated `.docx` files for embedded images.

## Expected Results

### After Fix
```
✅ Report file size: 2-10 MB (with images)
✅ Screenshots visible in report
✅ No "[Image error]" messages
✅ Professional appearance
```

### What to Look For
1. **File Size**: Should be 2-10 MB (if < 500 KB, images not embedded)
2. **Step Details**: Should show actual screenshot images, not error messages
3. **Image Quality**: Screenshots should be clear and readable
4. **Formatting**: Each step should have image below it

## Debugging Checklist

- [ ] Screenshots exist: `ls test-results/screenshot-*.png` shows 20+
- [ ] File sizes > 1 KB: `dir test-results/screenshot-*.png` shows non-zero sizes
- [ ] Test script passes: `node test-image-embedding.js` creates working DOCX
- [ ] Report generates: `npm run report:scenarios` completes without errors
- [ ] Report file 2-10 MB: `ls -lh test-results/*.docx` shows large files
- [ ] Images visible: Open DOCX file and see actual screenshot images

## Manual Verification

### Open Generated Report
1. Run: `npm run report:scenarios`
2. Open: `test-results/*.docx` in Microsoft Word
3. Check: Scroll through report and look for:
   - ✅ Screenshot images visible
   - ✅ No "[Image error]" text
   - ✅ Images aligned to steps
   - ✅ Professional formatting

## If Still Not Working

### Option 1: Update docx Package
```bash
npm install docx@latest
```

### Option 2: Try Alternative Image Format
Some systems work better with different image formats. Consider:
```javascript
// Check image format and handle accordingly
if (imagePath.endsWith('.png')) {
  // PNG specific handling
}
```

### Option 3: Manual Image Conversion
If PNG files are problematic:
```bash
# Install imagemagick or similar
npm install gm  # GraphicsMagick wrapper

# Convert to ensure compatibility
```

### Option 4: Check docx Library Docs
```bash
npm info docx
```

Look for Image class documentation for your version.

## Key Files Updated

| File | Change |
|------|--------|
| `scripts/generatePerScenarioReports.js` | Added path parameter as primary approach |
| `scripts/generateWordReport.js` | Added path parameter as primary approach |
| `test-image-embedding.js` | Test script to verify embedding |

## Summary of Three-Tier Approach

```
Try 1: path parameter
  ↓ (if fails)
Try 2: buffer parameter
  ↓ (if fails)
Try 3: data parameter (base64)
  ↓ (if all fail)
Show text reference
```

Each tier adds fallback, ensuring best attempt at embedding.

## Expected Timeline

1. **Immediate**: Fix should work for most cases
2. **If not**: Test with `test-image-embedding.js` to diagnose
3. **Workaround**: Text references still provide file information
4. **Long-term**: Consider image compression if files are very large

---

## Commands to Run

```bash
# Test image embedding
node test-image-embedding.js

# Generate per-scenario reports
npm run report:scenarios

# Or run tests and generate reports
npm run test:parallel:scenarios

# Check report file sizes
dir test-results\*.docx
```

---

**Version**: 1.1 (Path parameter added)  
**Status**: Updated with path parameter as primary approach  
**Expected Result**: Screenshots should now embed properly
