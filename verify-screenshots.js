// verify-screenshots.js
// Verify that screenshot files are valid and can be embedded

const fs = require('fs');
const path = require('path');

console.log('Verifying screenshot files...\n');

const testResultsDir = path.join(__dirname, 'test-results');

if (!fs.existsSync(testResultsDir)) {
  console.log('❌ test-results directory not found!');
  process.exit(1);
}

// Find all screenshots
const files = fs.readdirSync(testResultsDir);
const screenshots = files
  .filter(f => f.startsWith('screenshot-') && f.endsWith('.png'))
  .sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)[0]);
    const numB = parseInt(b.match(/\d+/)[0]);
    return numA - numB;
  });

console.log(`Found ${screenshots.length} screenshot(s)\n`);

if (screenshots.length === 0) {
  console.log('⚠️  No screenshots found. Run tests first with: npm run test:parallel');
  process.exit(0);
}

let validCount = 0;
let invalidCount = 0;
let totalSize = 0;

console.log('Checking each file...\n');

screenshots.forEach((file, index) => {
  const filePath = path.join(testResultsDir, file);
  const absolutePath = path.resolve(filePath);
  
  try {
    const stats = fs.statSync(filePath);
    const size = stats.size;
    totalSize += size;
    
    const isValid = size > 1000; // At least 1 KB
    const status = isValid ? '✅' : '⚠️ ';
    const sizeKB = (size / 1024).toFixed(1);
    
    if (isValid) {
      validCount++;
    } else {
      invalidCount++;
    }
    
    // Show first 5 and last 5
    if (index < 5 || index >= screenshots.length - 5) {
      console.log(`${status} ${file.padEnd(40)} ${sizeKB.padStart(8)} KB  (${absolutePath})`);
    } else if (index === 5 && screenshots.length > 10) {
      console.log(`   ... ${screenshots.length - 10} more files ...`);
    }
  } catch (error) {
    console.log(`❌ ${file.padEnd(40)} ERROR: ${error.message}`);
    invalidCount++;
  }
});

console.log('\n' + '='.repeat(70));
console.log('SUMMARY');
console.log('='.repeat(70));
console.log(`Total screenshots: ${screenshots.length}`);
console.log(`Valid (> 1 KB):   ${validCount} ✅`);
console.log(`Invalid:          ${invalidCount} ❌`);
console.log(`Total size:       ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
console.log('='.repeat(70));

if (validCount === screenshots.length) {
  console.log('\n✅ All screenshot files are valid and ready for embedding!');
  console.log('\nNext steps:');
  console.log('1. Run: npm run report:scenarios');
  console.log('2. Check: ls test-results/*.docx');
  console.log('3. Open: Any .docx file in Word');
} else {
  console.log('\n⚠️  Some screenshot files are invalid or too small.');
  console.log('This might indicate:');
  console.log('- Test failures caused early termination');
  console.log('- Screenshot capture issues');
  console.log('- Disk space problems');
  console.log('\nTry running tests again:');
  console.log('npm run test:parallel:scenarios:headed');
}

// Test if path resolution works
console.log('\n' + '='.repeat(70));
console.log('PATH RESOLUTION TEST');
console.log('='.repeat(70));

if (screenshots.length > 0) {
  const testFile = screenshots[0];
  const relativePath = path.join(testResultsDir, testFile);
  const absolutePath = path.resolve(relativePath);
  
  console.log(`Relative: ${relativePath}`);
  console.log(`Absolute: ${absolutePath}`);
  console.log(`Exists:   ${fs.existsSync(absolutePath) ? '✅ YES' : '❌ NO'}`);
  console.log(`Readable: ${fs.accessSync(absolutePath, fs.constants.R_OK) ? '❌' : '✅'} (no error = readable)`);
}

console.log('\n✅ Screenshot verification complete!');
