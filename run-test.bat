@echo off

cd /d C:\Users\Admin\JS_Playwright

echo Running Parallel Headed Tests...
call npm run test:parallel:headed

echo Verifying Screenshots...
node verify-screenshots.js

echo Testing Image Embedding...
node test-image-embedding.js

echo Generating Scenario Reports...
call npm run report:scenarios

echo Done!
pause
