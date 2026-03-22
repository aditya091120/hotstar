@echo off
REM Hotstar Full Stack Setup Script for Windows

echo.
echo 🚀 Setting up Hotstar Full Stack Application...
echo.

REM Backend Setup
echo 📦 Setting up Backend...
cd backend
echo Installing backend dependencies...
call npm install

REM Create .env if not exists
if not exist .env (
    copy .env.example .env
    echo ✅ Created backend .env file. Please update MongoDB URI if needed.
)

cd..
echo.

REM Frontend Setup
echo 📦 Setting up Frontend...
cd frontend
echo Installing frontend dependencies...
call npm install

cd..
echo.

echo ✅ Setup complete!
echo.
echo 📝 Next steps:
echo 1. Make sure MongoDB is running
echo 2. Update backend\.env with your MongoDB connection string
echo 3. Run backend: cd backend ^& npm run dev
echo 4. Run frontend in another terminal: cd frontend ^& npm start
echo.
echo 🎉 Happy streaming!
pause
