// Diagnose docx imports
const path = require('path');

try {
  console.log('🔍 Checking docx module imports...\n');
  
  const docxPath = require.resolve('docx');
  console.log('docx module path:', docxPath);
  console.log('');
  
  // Try different import methods
  console.log('Method 1: Destructuring from require');
  try {
    const { Image } = require('docx');
    console.log('  ✅ Image imported successfully');
    console.log('  Type:', typeof Image);
  } catch (e) {
    console.log('  ❌ Failed:', e.message);
  }
  
  console.log('');
  console.log('Method 2: Direct require');
  try {
    const docx = require('docx');
    console.log('  ✅ docx loaded');
    console.log('  Image:', typeof docx.Image);
    console.log('  Document:', typeof docx.Document);
    console.log('  First 10 exports:', Object.keys(docx).slice(0, 10));
  } catch (e) {
    console.log('  ❌ Failed:', e.message);
  }
  
  console.log('');
  console.log('Method 3: Check main entry point');
  try {
    const packageJson = require('docx/package.json');
    console.log('  docx version:', packageJson.version);
    console.log('  main entry:', packageJson.main);
  } catch (e) {
    console.log('  ❌ Failed:', e.message);
  }
  
} catch (error) {
  console.error('Fatal error:', error.message);
}
