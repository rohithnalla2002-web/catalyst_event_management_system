@echo off
echo ========================================
echo Wedding Chatbot Setup Script
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://www.python.org/
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Python and Node.js are installed
echo.

REM Setup Backend
echo ========================================
echo Setting up Backend...
echo ========================================
cd backend

REM Create virtual environment
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install Python dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    echo.
    echo [IMPORTANT] Please edit backend\.env with your configuration:
    echo   - MONGO_URI: Your MongoDB connection string
    echo   - DB_NAME: Your database name
    echo   - COLLECTION_NAME: Your collection name
    echo   - GROQ_API_KEY: Your Groq API key from https://console.groq.com/
    echo.
)

cd ..

REM Setup Frontend Widget
echo.
echo ========================================
echo Setting up Frontend Widget...
echo ========================================
cd chatbot-widget

REM Install Node dependencies
if not exist "node_modules" (
    echo Installing Node.js dependencies...
    call npm install
) else (
    echo Node modules already installed
)

REM Build the widget
echo Building widget...
call npm run build

cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Edit backend\.env with your MongoDB and Groq API credentials
echo 2. Import data to MongoDB: cd backend ^&^& python import_data.py
echo 3. Start backend: cd backend ^&^& venv\Scripts\activate ^&^& python app.py
echo 4. Integrate widget into your React app (see README.md)
echo.
echo For detailed instructions, see:
echo   - QUICKSTART.md for quick setup
echo   - README.md for full documentation
echo   - DEPLOYMENT.md for production deployment
echo.
pause
