#!/usr/bin/env node
// Validate report generation fix
const fs = require('fs');
const path = require('path');

console.log('🔍 Validating Test Report Generation Fix...\n');

// Check test results directory
const testResultsDir = path.join(__dirname, 'test-results');
if (!fs.existsSync(testResultsDir)) {
  console.log('❌ test-results directory not found');
  process.exit(1);
}

// Check for screenshots
const screenshots = fs.readdirSync(testResultsDir)
  .filter(f => f.startsWith('screenshot-') && f.endsWith('.png'));

console.log(`📸 Screenshots found: ${screenshots.length}`);
if (screenshots.length > 0) {
  screenshots.slice(0, 5).forEach(s => console.log(`   ✓ ${s}`));
  if (screenshots.length > 5) {
    console.log(`   ... and ${screenshots.length - 5} more`);
  }
}

// Check for test report
const reportPath = path.join(testResultsDir, 'Test_Report.docx');
if (fs.existsSync(reportPath)) {
  const stats = fs.statSync(reportPath);
  const sizeKB = (stats.size / 1024).toFixed(2);
  console.log(`\n📄 Word Report: ${reportPath}`);
  console.log(`   Size: ${sizeKB} KB`);
  
  if (stats.size < 50) {
    console.log('   ⚠️  Report appears empty or corrupted (< 50 KB)');
    console.log('   🔧 Run: npm run report:regenerate');
  } else if (stats.size < 500) {
    console.log('   ⚠️  Report is small - may not have all screenshots');
  } else {
    console.log('   ✅ Report size looks good!');
  }
} else {
  console.log('\n❌ Test_Report.docx not found');
  console.log('   Run: npm run report:regenerate');
}

// Check JSON report
const jsonPath = path.join(testResultsDir, 'report.json');
if (fs.existsSync(jsonPath)) {
  try {
    const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    console.log(`\n📊 Test Data (report.json):`);
    let scenarios = 0, steps = 0;
    
    if (Array.isArray(jsonData)) {
      jsonData.forEach(feature => {
        if (feature.elements) {
          scenarios += feature.elements.length;
          feature.elements.forEach(scenario => {
            if (scenario.steps) steps += scenario.steps.length;
          });
        }
      });
    }
    
    console.log(`   Scenarios: ${scenarios}`);
    console.log(`   Steps: ${steps}`);
  } catch (e) {
    console.log('   ⚠️  Could not parse report.json');
  }
}

// Summary
console.log('\n✅ Validation complete!\n');
console.log('Summary:');
console.log(`  Screenshots ready: ${screenshots.length > 0 ? '✅' : '❌'}`);
console.log(`  Report exists: ${fs.existsSync(reportPath) ? '✅' : '❌'}`);
console.log(`  Test data present: ${fs.existsSync(jsonPath) ? '✅' : '❌'}`);

console.log('\nNext steps:');
if (!fs.existsSync(reportPath) || (fs.existsSync(reportPath) && fs.statSync(reportPath).size < 50)) {
  console.log('  1. Run tests: npm run test:word');
  console.log('  2. Check report: test-results/Test_Report.docx');
} else {
  console.log('  ✅ Report is ready: test-results/Test_Report.docx');
  console.log('  📋 Open the report to verify screenshots are embedded');
}
