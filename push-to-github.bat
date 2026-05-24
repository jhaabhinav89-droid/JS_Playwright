@echo off
echo =========================================================
echo    Pushing JS_Playwright to GitHub
echo =========================================================
echo.

REM Navigate to project directory
cd /d C:\Users\Admin\JS_Playwright

REM Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed or not in PATH
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

REM Check current status
echo Step 1: Checking git status...
echo.
git status
echo.

REM Initialize git if needed
echo Step 2: Initializing git repository...
git init
echo.

REM Add all files
echo Step 3: Adding all files to staging area...
git add .
echo.

REM Show what will be committed
echo Step 4: Files to be committed:
echo.
git status
echo.

REM Configure git user (using default values - modify as needed)
echo Step 5: Configuring git user...
git config user.email "your-email@example.com"
git config user.name "Your Name"
echo User configured.
echo.

REM Create commit
echo Step 6: Creating commit...
git commit -m "feat: Add parallel test execution with dynamic report naming

- Added @run_Parallel tag to all feature files
- Implemented dynamic report filename generation (Scenario_DateTime_Status.docx)
- Added 4 new npm scripts for parallel execution
- Enhanced screenshot embedding in Word reports
- Created comprehensive parallel execution documentation
- Added comprehensive documentation and guides

Co-authored-by: Copilot ^<223556219+Copilot@users.noreply.github.com^>"
echo.

REM Setup remote
echo Step 7: Setting up GitHub remote...
git remote remove origin 2>nul
git remote add origin https://github.com/jhaabhinav89-droid/JS_Playwright.git
echo Remote added.
echo.

REM Verify remote
echo Step 8: Verifying remote connection:
git remote -v
echo.

REM Rename branch to main
echo Step 9: Setting main as primary branch...
git branch -M main
echo.

REM Push to repository
echo Step 10: Pushing to GitHub...
echo.
git push -u origin main

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Push failed!
    echo.
    echo Possible solutions:
    echo 1. Verify GitHub credentials are configured
    echo 2. Use Personal Access Token instead of password
    echo 3. Check repository URL is correct
    echo 4. Verify you have push permissions
    echo.
    echo For more help, see: GITHUB_PUSH_GUIDE.md
    pause
    exit /b 1
)

echo.
echo =========================================================
echo    SUCCESS! Code pushed to GitHub
echo =========================================================
echo.
echo Repository: https://github.com/jhaabhinav89-droid/JS_Playwright
echo Branch: main
echo.
echo Verify at: https://github.com/jhaabhinav89-droid/JS_Playwright/commits/main
echo.
pause
