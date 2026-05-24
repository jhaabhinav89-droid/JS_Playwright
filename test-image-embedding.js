// test-image-embedding.js
// Quick test to verify image embedding works

const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, ImageRun } = require('docx');

async function testImageEmbedding() {
  console.log('Testing image embedding...\n');
  
  const testResultsDir = path.join(__dirname, 'test-results');
  
  // Find first screenshot
  const files = fs.readdirSync(testResultsDir);
  const screenshots = files.filter(f => f.startsWith('screenshot-') && f.endsWith('.png'));
  
  if (screenshots.length === 0) {
    console.log('❌ No screenshots found in test-results/');
    return;
  }
  
  const firstScreenshot = screenshots[0];
  const imagePath = path.join(testResultsDir, firstScreenshot);
  const absolutePath = path.resolve(imagePath);
  
  console.log(`Found screenshot: ${firstScreenshot}`);
  console.log(`Full path: ${absolutePath}`);
  console.log(`File exists: ${fs.existsSync(absolutePath)}`);
  console.log(`File size: ${fs.statSync(absolutePath).size} bytes\n`);
  
  try {
    // Create test document with image
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            text: 'Test Image Embedding',
            bold: true,
            size: 28
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            text: `Testing with: ${firstScreenshot}`,
            italics: true
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new ImageRun({
                data: fs.readFileSync(absolutePath).toString('base64'),
                transformation: {
                  width: 550,
                  height: 350
                }
              })
            ]
          })
        ]
      }]
    });
    
    const buffer = await Packer.toBuffer(doc);
    const outputPath = path.join(testResultsDir, 'test-image-embedding.docx');
    fs.writeFileSync(outputPath, buffer);
    
    console.log(`✅ Test document created successfully!`);
    console.log(`   File: test-image-embedding.docx`);
    console.log(`   Size: ${buffer.length} bytes`);
    console.log(`\n   Open this file to verify image embedding works.`);
    
  } catch (error) {
    console.error(`❌ Error creating test document:`);
    console.error(`   ${error.message}`);
    console.error(`\n   Stack: ${error.stack}`);
  }
}

testImageEmbedding();
