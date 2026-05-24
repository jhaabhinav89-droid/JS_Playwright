#!/usr/bin/env node
// Quick script to regenerate the Word report from existing test data

const { generateWordReport } = require('./scripts/generateWordReport');

console.log('Generating Word report from test results...');
generateWordReport().then(() => {
  console.log('Report generation complete!');
  process.exit(0);
}).catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
