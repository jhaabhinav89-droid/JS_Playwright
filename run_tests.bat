@echo off
cd /d C:\Users\Admin\JS_Playwright
@REM $env:HEADED="true"; npx cucumber-js features/complete-ecommerce-journey.feature --tags "@run_Parallel"
npm test