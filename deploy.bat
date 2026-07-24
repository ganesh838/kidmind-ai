@echo off
echo ===================================================
echo   KidMind AI - Production Firebase Deployer
echo ===================================================
echo.
echo 1. Checking if Firebase CLI is logged in...
call npx firebase-tools login
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Firebase login failed. Please ensure you authorize the CLI.
    pause
    exit /b %errorlevel%
)

echo.
echo 2. Enabling Next.js Web Frameworks experiment...
call npx firebase-tools experiments:enable webframeworks

echo.
echo 3. Linking your Firebase project...
echo Please select your project and choose an alias (like "default"):
call npx firebase-tools use --add

echo.
echo 4. Compiling a production Next.js build...
call npm run build
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Build failed. Please fix any compiler errors before deploying.
    pause
    exit /b %errorlevel%
)

echo.
echo 5. Deploying to Firebase Hosting & Firestore...
call npx firebase-tools deploy
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Firebase deployment failed.
    pause
    exit /b %errorlevel%
)

echo.
echo ===================================================
echo   SUCCESS! KidMind AI is now live! 🎉🚀
echo ===================================================
pause
