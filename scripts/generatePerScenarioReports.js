// scripts/generatePerScenarioReports.js
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, HeadingLevel, ImageRun, BorderStyle, WidthType } = require('docx');

// Color mapping for different action types
const actionColors = {
  click: 'FFFF00',
  fill: '00FF00',
  type: '00FF00',
  wait: 'FFA500',
  validate: 'FFC0CB',
  navigate: 'FF0000',
  launch: 'FF0000',
  hover: 'FFB6C1',
  check: '87CEEB',
  press: 'DDA0DD',
  select: '90EE90',
  screenshot: 'E6E6FA',
  default: 'D3D3D3'
};

// Get action type
function getActionType(stepText) {
  const text = stepText.toLowerCase();
  if (text.includes('click')) return 'click';
  if (text.includes('fill') || text.includes('enter')) return 'fill';
  if (text.includes('type')) return 'type';
  if (text.includes('wait')) return 'wait';
  if (text.includes('validate') || text.includes('assert') || text.includes('expect')) return 'validate';
  if (text.includes('navigate') || text.includes('launch') || text.includes('goto')) return 'navigate';
  if (text.includes('launch')) return 'launch';
  if (text.includes('hover')) return 'hover';
  if (text.includes('check')) return 'check';
  if (text.includes('press')) return 'press';
  if (text.includes('select')) return 'select';
  if (text.includes('screenshot')) return 'screenshot';
  return 'default';
}

// Get highlight color
function getHighlightColor(actionType) {
  return actionColors[actionType] || actionColors['default'];
}

// Create highlighted run
function createHighlightedRun(text, actionType) {
  const color = getHighlightColor(actionType);
  return new TextRun({
    text: text,
    bold: false,
    color: '000000',
    highlight: color,
    size: 22
  });
}

// Convert image to paragraph - Simple reliable approach
function createImageParagraph(imagePath, maxWidth = 550, maxHeight = 350) {
  try {
    if (!fs.existsSync(imagePath)) {
      return new Paragraph({
        text: `[Image: ${path.basename(imagePath)}]`,
        italics: true,
        color: 'C0C0C0'
      });
    }

    const imageData = fs.readFileSync(imagePath);
    const base64String = imageData.toString('base64');
    
    // Use simple approach: ImageRun with base64
    return new Paragraph({
      children: [
        new ImageRun({
          data: base64String,
          transformation: {
            width: maxWidth,
            height: maxHeight
          }
        })
      ],
      spacing: { after: 150 }
    });
  } catch (error) {
    // Fallback: Just show filename as text reference
    return new Paragraph({
      text: `[Image: ${path.basename(imagePath)}]`,
      italics: true,
      color: 'C0C0C0'
    });
  }
}

// Parse test results
function parseTestResults() {
  const reportPath = path.join(__dirname, '../test-results/report.json');
  
  if (!fs.existsSync(reportPath)) {
    console.log('No test report found.');
    return null;
  }
  
  const data = fs.readFileSync(reportPath, 'utf8');
  return JSON.parse(data);
}

// Get all screenshots
function getAvailableScreenshots() {
  const testResultsDir = path.join(__dirname, '../test-results');
  
  if (!fs.existsSync(testResultsDir)) {
    return {};
  }
  
  const files = fs.readdirSync(testResultsDir);
  const screenshots = files
    .filter(file => file.startsWith('screenshot-') && file.endsWith('.png'))
    .sort();
  
  // Return object indexed by timestamp
  const screenshotMap = {};
  screenshots.forEach((file, index) => {
    screenshotMap[index] = path.join(testResultsDir, file);
  });
  
  return screenshotMap;
}

// Generate report for a single scenario
async function generateScenarioReport(feature, scenario, screenshots, screenshotIndex = 0) {
  const sections = [];
  
  // Title
  const scenarioName = scenario.name || 'Unknown Scenario';
  const featureName = feature.name || 'Unknown Feature';
  
  sections.push(
    new Paragraph({
      text: featureName,
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 }
    }),
    new Paragraph({
      text: scenarioName,
      heading: HeadingLevel.HEADING_2,
      alignment: AlignmentType.CENTER,
      spacing: { after: 300 }
    }),
    new Paragraph({
      text: `Generated: ${new Date().toLocaleString()}`,
      alignment: AlignmentType.CENTER,
      spacing: { after: 300 },
      italics: true,
      size: 20
    })
  );
  
  // Scenario Status
  const hasFailed = scenario.steps && scenario.steps.some(s => s.result && s.result.status === 'failed');
  const statusText = hasFailed ? 'FAILED' : 'PASSED';
  const statusColor = hasFailed ? 'FF0000' : '008000';
  
  sections.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `Status: ${statusText}`,
          bold: true,
          color: statusColor,
          size: 28
        })
      ],
      spacing: { after: 300 }
    })
  );
  
  // Step Details with Screenshots
  sections.push(
    new Paragraph({
      text: 'Step-by-Step Execution',
      heading: HeadingLevel.HEADING_2,
      spacing: { after: 200 }
    })
  );
  
  let localScreenshotIndex = screenshotIndex;
  
  if (scenario.steps) {
    scenario.steps.forEach((step, index) => {
      const actionType = getActionType(step.name || '');
      const stepStatus = step.result ? step.result.status : 'unknown';
      const statusIcon = stepStatus === 'passed' ? '✓ PASS' : stepStatus === 'failed' ? '✗ FAIL' : '- SKIP';
      const statusColor = stepStatus === 'passed' ? '008000' : stepStatus === 'failed' ? 'FF0000' : '808080';
      
      // Step header
      sections.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${index + 1}. `,
              bold: true,
              color: '0070C0',
              size: 24
            }),
            new TextRun({
              text: statusIcon,
              bold: true,
              color: statusColor,
              size: 24
            })
          ],
          spacing: { after: 50 }
        })
      );
      
      // Step text with highlighting
      sections.push(
        new Paragraph({
          children: [
            createHighlightedRun(step.name || 'Unknown step', actionType)
          ],
          spacing: { after: 100 }
        })
      );
      
      // Error message if failed
      if (step.result && step.result.error_message) {
        sections.push(
          new Paragraph({
            text: `Error: ${step.result.error_message}`,
            spacing: { after: 100 },
            italics: true,
            color: 'FF0000',
            border: {
              top: {
                color: 'FF0000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6
              }
            }
          })
        );
      }
      
      // Add screenshot for this step (if available)
      if (screenshots[localScreenshotIndex]) {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `Screenshot:`,
                bold: true,
                italics: true,
                color: '808080',
                size: 20
              })
            ],
            spacing: { before: 50, after: 100 }
          }),
          createImageParagraph(screenshots[localScreenshotIndex], 550, 350)
        );
        localScreenshotIndex++;
      }
      
      sections.push(new Paragraph({
        text: '',
        spacing: { after: 150 }
      }));
    });
  }
  
  // Create document
  const doc = new Document({
    sections: [{ children: sections }]
  });
  
  return { doc, nextScreenshotIndex: localScreenshotIndex };
}

// Generate report filename
function generateScenarioFilename(feature, scenario) {
  const scenarioName = (scenario.name || 'Scenario').replace(/\s+/g, '_');
  
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const dateTime = `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
  
  const hasFailed = scenario.steps && scenario.steps.some(s => s.result && s.result.status === 'failed');
  const status = hasFailed ? 'Fail' : 'Pass';
  
  const filename = `${scenarioName}_${dateTime}_${status}.docx`;
  return filename;
}

// Main function: Generate reports for all scenarios
async function generateAllScenarioReports() {
  try {
    const testData = parseTestResults();
    
    if (!testData) {
      console.log('Could not generate reports - no test data');
      return;
    }
    
    const screenshots = getAvailableScreenshots();
    const testResultsDir = path.join(__dirname, '../test-results');
    
    let currentScreenshotIndex = 0;
    let reportCount = 0;
    
    if (Array.isArray(testData)) {
      for (const feature of testData) {
        if (feature.elements) {
          for (const scenario of feature.elements) {
            try {
              // Generate report for this scenario
              const { doc, nextScreenshotIndex } = await generateScenarioReport(
                feature,
                scenario,
                screenshots,
                currentScreenshotIndex
              );
              
              // Save report with dynamic filename
              const filename = generateScenarioFilename(feature, scenario);
              const reportPath = path.join(testResultsDir, filename);
              
              const buffer = await Packer.toBuffer(doc);
              fs.writeFileSync(reportPath, buffer);
              
              console.log(`✓ Report generated: ${filename}`);
              reportCount++;
              
              currentScreenshotIndex = nextScreenshotIndex;
            } catch (error) {
              console.error(`Error generating report for scenario "${scenario.name}":`, error);
            }
          }
        }
      }
    }
    
    console.log(`\n✅ Generated ${reportCount} scenario report(s)`);
    console.log(`📁 Reports saved in: ${testResultsDir}`);
    
  } catch (error) {
    console.error('Error generating scenario reports:', error);
  }
}

// Run if called directly
if (require.main === module) {
  generateAllScenarioReports().then(() => {
    console.log('Report generation complete!');
  }).catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { generateAllScenarioReports };
