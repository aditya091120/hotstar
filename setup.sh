#!/bin/bash

# Hotstar Full Stack Setup Script

echo "🚀 Setting up Hotstar Full Stack Application..."
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd backend
echo "Installing backend dependencies..."
npm install

# Create .env if not exists
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created backend .env file. Please update MongoDB URI if needed."
fi

cd ..
echo ""

# Frontend Setup
echo "📦 Setting up Frontend..."
cd frontend
echo "Installing frontend dependencies..."
npm install

cd ..
echo ""

echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Make sure MongoDB is running"
echo "2. Update backend/.env with your MongoDB connection string"
echo "3. Run backend: cd backend && npm run dev"
echo "4. Run frontend in another terminal: cd frontend && npm start"
echo ""
echo "🎉 Happy streaming!"
