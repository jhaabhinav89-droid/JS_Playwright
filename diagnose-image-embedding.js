// diagnose-image-embedding.js
// Diagnose which Image parameter works with docx library

const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, ImageRun } = require('docx');

async function diagnoseImageEmbedding() {
  console.log('🔍 Diagnosing Image Embedding Approaches...\n');
  console.log('docx version:', require('docx/package.json').version);
  console.log('');

  const testResultsDir = path.join(__dirname, 'test-results');
  
  // Find first screenshot
  const files = fs.readdirSync(testResultsDir);
  const screenshots = files.filter(f => f.startsWith('screenshot-') && f.endsWith('.png'));
  
  if (screenshots.length === 0) {
    console.log('❌ No screenshots found. Run tests first.');
    return;
  }

  const imagePath = path.join(testResultsDir, screenshots[0]);
  const absolutePath = path.resolve(imagePath);
  
  console.log(`Test image: ${screenshots[0]}`);
  console.log(`Size: ${fs.statSync(imagePath).size} bytes\n`);

  const results = {};

  // Test 1: path parameter
  console.log('Test 1: Using path parameter...');
  try {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ text: 'Test 1: path parameter' }),
          new Paragraph({
            children: [
              new ImageRun({
                path: absolutePath,
                transformation: { width: 200, height: 150 }
              })
            ]
          })
        ]
      }]
    });
    
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(path.join(testResultsDir, 'test-path-param.docx'), buffer);
    results['path'] = { success: true, size: buffer.length };
    console.log(`✅ Success! File size: ${buffer.length} bytes\n`);
  } catch (e) {
    results['path'] = { success: false, error: e.message };
    console.log(`❌ Failed: ${e.message}\n`);
  }

  // Test 2: buffer parameter
  console.log('Test 2: Using buffer parameter...');
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ text: 'Test 2: buffer parameter' }),
          new Paragraph({
            children: [
              new ImageRun({
                buffer: imageBuffer,
                transformation: { width: 200, height: 150 }
              })
            ]
          })
        ]
      }]
    });
    
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(path.join(testResultsDir, 'test-buffer-param.docx'), buffer);
    results['buffer'] = { success: true, size: buffer.length };
    console.log(`✅ Success! File size: ${buffer.length} bytes\n`);
  } catch (e) {
    results['buffer'] = { success: false, error: e.message };
    console.log(`❌ Failed: ${e.message}\n`);
  }

  // Test 3: data parameter (base64)
  console.log('Test 3: Using data parameter (base64)...');
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Data = imageBuffer.toString('base64');
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ text: 'Test 3: data parameter (base64)' }),
          new Paragraph({
            children: [
              new ImageRun({
                data: base64Data,
                transformation: { width: 200, height: 150 }
              })
            ]
          })
        ]
      }]
    });
    
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(path.join(testResultsDir, 'test-data-param.docx'), buffer);
    results['data'] = { success: true, size: buffer.length };
    console.log(`✅ Success! File size: ${buffer.length} bytes\n`);
  } catch (e) {
    results['data'] = { success: false, error: e.message };
    console.log(`❌ Failed: ${e.message}\n`);
  }

  // Summary
  console.log('='.repeat(60));
  console.log('SUMMARY');
  console.log('='.repeat(60));
  console.log(JSON.stringify(results, null, 2));
  console.log('');

  const successMethods = Object.keys(results).filter(k => results[k].success);
  if (successMethods.length > 0) {
    console.log(`✅ Working methods: ${successMethods.join(', ')}`);
    console.log(`\n📝 Use this in code: new Image({ ${successMethods[0]}: ... })`);
    console.log('\nTest files created:');
    successMethods.forEach(m => {
      console.log(`  - test-${m}-param.docx`);
    });
  } else {
    console.log('❌ No methods work! This might indicate:');
    console.log('  1. docx library version incompatibility');
    console.log('  2. Missing dependencies');
    console.log('  3. Image file corruption');
  }
}

diagnoseImageEmbedding().catch(console.error);
