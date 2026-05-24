module.exports = {
  default: {
    require: ['features/step_definitions/**/*.js', 'features/support/**/*.js'],
    requireModule: [],
    format: [
      'progress-bar',
      'html:test-results/report.html',
      'json:test-results/report.json'
    ],
    formatOptions: { snippetInterface: 'async-await' },
    parallel: 2
  }
};
