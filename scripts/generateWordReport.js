// scripts/generateWordReport.js
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, UnderlineType, HeadingLevel, ImageRun, convertInchesToTwip, WidthType, BorderStyle } = require('docx');

// Color mapping for different action types
const actionColors = {
  click: 'FFFF00',        // Yellow highlight
  fill: '00FF00',         // Green highlight
  type: '00FF00',         // Green highlight
  wait: 'FFA500',         // Orange highlight
  validate: 'FFC0CB',     // Pink highlight
  navigate: 'FF0000',     // Red highlight
  launch: 'FF0000',       // Red highlight
  hover: 'FFB6C1',        // Light pink highlight
  check: '87CEEB',        // Sky blue highlight
  press: 'DDA0DD',        // Plum highlight
  select: '90EE90',       // Light green highlight
  screenshot: 'E6E6FA',   // Lavender highlight
  default: 'D3D3D3'       // Light gray highlight
};

// Get all available screenshots
function getAvailableScreenshots() {
  const testResultsDir = path.join(__dirname, '../test-results');
  
  if (!fs.existsSync(testResultsDir)) {
    return [];
  }
  
  const files = fs.readdirSync(testResultsDir);
  const screenshots = files
    .filter(file => file.startsWith('screenshot-') && file.endsWith('.png'))
    .sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)[0]);
      const numB = parseInt(b.match(/\d+/)[0]);
      return numA - numB;
    });
  
  return screenshots.map(file => path.join(testResultsDir, file));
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
      spacing: { after: 200 }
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

// Action type classification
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

// Color codes for highlighting
function getHighlightColor(actionType) {
  return actionColors[actionType] || actionColors['default'];
}

// Generate colored text run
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

// Read test results from Cucumber report
function parseTestResults() {
  const reportPath = path.join(__dirname, '../test-results/report.json');
  
  if (!fs.existsSync(reportPath)) {
    console.log('No test report found. Run tests first!');
    return null;
  }
  
  const data = fs.readFileSync(reportPath, 'utf8');
  return JSON.parse(data);
}

// Extract scenario information from test data
function getScenarioInfo(testData) {
  let scenarioName = 'Test';
  let exampleName = '';
  let passStatus = 'Pass';
  
  if (Array.isArray(testData) && testData.length > 0) {
    const feature = testData[0];
    if (feature.elements && feature.elements.length > 0) {
      const scenario = feature.elements[0];
      scenarioName = scenario.name || 'Test';
      
      // Check if it's a scenario outline with examples
      if (scenario.examples && scenario.examples.length > 0) {
        exampleName = scenario.examples[0].name || '';
      }
      
      // Determine pass/fail status
      const hasFailed = scenario.steps && scenario.steps.some(s => s.result && s.result.status === 'failed');
      passStatus = hasFailed ? 'Fail' : 'Pass';
    }
  }
  
  return { scenarioName, exampleName, passStatus };
}

// Generate filename with timestamp
function generateReportFilename() {
  const testData = parseTestResults();
  const { scenarioName, exampleName, passStatus } = getScenarioInfo(testData);
  
  // Get current datetime in format: YYYY-MM-DD_HH-MM-SS
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const dateTime = `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
  
  // Create filename: Scenario_Name_YYYY-MM-DD_HH-MM-SS_Pass/Fail_Example_Name.docx
  let filename = `${scenarioName.replace(/\s+/g, '_')}_${dateTime}_${passStatus}`;
  if (exampleName) {
    filename += `_${exampleName.replace(/\s+/g, '_')}`;
  }
  filename += '.docx';
  
  return filename;
}

// Generate Word document
async function generateWordReport() {
  try {
    const testData = parseTestResults();
    
    if (!testData) {
      console.log('Could not generate Word report - no test data');
      return;
    }

    const sections = [];
    
    // Title
    sections.push(
      new Paragraph({
        text: 'Playwright Test Execution Report',
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        spacing: { after: 300 }
      }),
      new Paragraph({
        text: `Generated: ${new Date().toLocaleString()}`,
        alignment: AlignmentType.CENTER,
        spacing: { after: 500 },
        italics: true
      })
    );

    // Summary
    let totalScenarios = 0;
    let passedScenarios = 0;
    let failedScenarios = 0;
    let totalSteps = 0;
    let passedSteps = 0;
    let failedSteps = 0;

    // Process test data
    if (Array.isArray(testData)) {
      testData.forEach(feature => {
        if (feature.elements) {
          feature.elements.forEach(scenario => {
            totalScenarios++;
            const scenarioFailed = scenario.steps && scenario.steps.some(s => s.result && s.result.status === 'failed');
            if (scenarioFailed) failedScenarios++;
            else passedScenarios++;

            if (scenario.steps) {
              scenario.steps.forEach(step => {
                totalSteps++;
                if (step.result) {
                  if (step.result.status === 'passed') passedSteps++;
                  if (step.result.status === 'failed') failedSteps++;
                }
              });
            }
          });
        }
      });
    }

    // Summary section
    sections.push(
      new Paragraph({
        text: 'Test Summary',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 200 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Total Scenarios: ',
            bold: true
          }),
          new TextRun(totalScenarios.toString())
        ],
        spacing: { after: 100 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Passed: ',
            bold: true,
            color: '008000'
          }),
          new TextRun({
            text: passedScenarios.toString(),
            color: '008000'
          })
        ],
        spacing: { after: 100 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Failed: ',
            bold: true,
            color: 'FF0000'
          }),
          new TextRun({
            text: failedScenarios.toString(),
            color: 'FF0000'
          })
        ],
        spacing: { after: 100 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Total Steps: ',
            bold: true
          }),
          new TextRun(totalSteps.toString())
        ],
        spacing: { after: 400 }
      })
    );

    // Color legend
    sections.push(
      new Paragraph({
        text: 'Action Type Legend',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 200 }
      })
    );

    const legendItems = [
      { type: 'Click', color: 'FFFF00', desc: 'Element click actions' },
      { type: 'Fill/Type', color: '00FF00', desc: 'Text input actions' },
      { type: 'Wait', color: 'FFA500', desc: 'Wait/pause actions' },
      { type: 'Validate', color: 'FFC0CB', desc: 'Assertion/validation actions' },
      { type: 'Navigate', color: 'FF0000', desc: 'Navigation/launch actions' },
      { type: 'Hover', color: 'FFB6C1', desc: 'Hover actions' },
      { type: 'Check', color: '87CEEB', desc: 'Checkbox actions' },
      { type: 'Press', color: 'DDA0DD', desc: 'Keyboard press actions' }
    ];

    legendItems.forEach(item => {
      sections.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${item.type}: `,
              bold: true,
              color: '000000',
              highlight: item.color,
              size: 22
            }),
            new TextRun({
              text: item.desc,
              color: '000000'
            })
          ],
          spacing: { after: 100 }
        })
      );
    });

    sections.push(new Paragraph({ text: '', spacing: { after: 400 } }));

    // Screenshots Section
    const screenshots = getAvailableScreenshots();
    if (screenshots.length > 0) {
      sections.push(
        new Paragraph({
          text: 'Test Screenshots',
          heading: HeadingLevel.HEADING_2,
          spacing: { after: 200 }
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: `Total screenshots: ${screenshots.length}`,
              italics: true,
              color: '808080'
            })
          ],
          spacing: { after: 300 }
        })
      );

      screenshots.forEach((screenshotPath, index) => {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `Screenshot ${index + 1}`,
                bold: true,
                size: 22,
                color: '0070C0'
              })
            ],
            spacing: { after: 100 }
          }),
          createImageParagraph(screenshotPath),
          new Paragraph({
            children: [
              new TextRun({
                text: `File: ${path.basename(screenshotPath)}`,
                italics: true,
                size: 18,
                color: '808080'
              })
            ],
            spacing: { after: 300 }
          })
        );
      });
    }

    sections.push(new Paragraph({ text: '', spacing: { after: 400 } }));

    // Detailed results
    sections.push(
      new Paragraph({
        text: 'Detailed Test Actions',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 200 }
      })
    );

    if (Array.isArray(testData)) {
      testData.forEach(feature => {
        sections.push(
          new Paragraph({
            text: `Feature: ${feature.name || 'Unknown'}`,
            heading: HeadingLevel.HEADING_3,
            spacing: { after: 100 }
          })
        );

        if (feature.elements) {
          feature.elements.forEach(scenario => {
            const scenarioStatus = scenario.steps && scenario.steps.some(s => s.result && s.result.status === 'failed') ? 'FAILED' : 'PASSED';
            const statusColor = scenarioStatus === 'FAILED' ? 'FF0000' : '008000';

            sections.push(
              new Paragraph({
                children: [
                  new TextRun({
                    text: `● ${scenario.name} [${scenarioStatus}]`,
                    bold: true,
                    color: statusColor,
                    size: 24
                  })
                ],
                spacing: { after: 100 }
              })
            );

            if (scenario.steps) {
              scenario.steps.forEach(step => {
                const actionType = getActionType(step.name || '');
                const stepStatus = step.result ? step.result.status : 'unknown';
                const statusIcon = stepStatus === 'passed' ? '✓' : stepStatus === 'failed' ? '✗' : '-';

                sections.push(
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `  ${statusIcon} `,
                        bold: true,
                        color: stepStatus === 'passed' ? '008000' : stepStatus === 'failed' ? 'FF0000' : '808080'
                      }),
                      createHighlightedRun(step.name || 'Unknown step', actionType)
                    ],
                    spacing: { after: 50 }
                  })
                );

                if (step.result && step.result.error_message) {
                  sections.push(
                    new Paragraph({
                      text: `    Error: ${step.result.error_message}`,
                      spacing: { after: 100 },
                      italics: true,
                      color: 'FF0000'
                    })
                  );
                }
              });
            }

            sections.push(new Paragraph({ text: '', spacing: { after: 200 } }));
          });
        }
      });
    }

    // Create and save document
    const doc = new Document({
      sections: [{ children: sections }]
    });

    const buffer = await Packer.toBuffer(doc);
    const filename = generateReportFilename();
    const reportPath = path.join(__dirname, '../test-results', filename);
    
    // Also save as Test_Report.docx for backward compatibility
    const backupPath = path.join(__dirname, '../test-results/Test_Report.docx');

    fs.writeFileSync(reportPath, buffer);
    fs.writeFileSync(backupPath, buffer);
    
    console.log(`✓ Word report generated: ${reportPath}`);
    console.log(`✓ Backup saved as: ${backupPath}`);
    
    return reportPath;

  } catch (error) {
    console.error('Error generating Word report:', error);
  }
}

// Run if called directly
if (require.main === module) {
  generateWordReport().then(() => {
    console.log('Report generation complete!');
  });
}

module.exports = { generateWordReport };
