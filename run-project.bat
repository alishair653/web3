@echo off
echo Starting Ecommerce Project...
echo.

echo Step 1: Setting Node options for compatibility...
set NODE_OPTIONS=--openssl-legacy-provider

echo Step 2: Installing dependencies...
call npm install --legacy-peer-deps

echo Step 3: Starting the application...
call npm start

pause 