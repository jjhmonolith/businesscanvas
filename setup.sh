#!/bin/bash

# AI Business Canvas Setup Script
# This script sets up both frontend and backend dependencies

echo "🚀 Setting up AI Business Canvas Project..."

# Check if we're in the right directory
if [ ! -f "CLAUDE.md" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

# Backend setup
echo "📦 Setting up Backend..."
cd backend

# Install Python dependencies
echo "Installing Python packages..."
pip install fastapi==0.104.1
pip install uvicorn==0.24.0
pip install python-dotenv==1.0.0
pip install pydantic==2.4.2
pip install python-multipart==0.0.6
pip install openai==2.26.0
pip install httpx==0.25.0

# Try to install ChatKit (may fail if not available)
echo "Attempting to install OpenAI ChatKit..."
pip install openai-chatkit==1.6.3 || echo "⚠️ ChatKit installation failed - will run in fallback mode"

cd ..

# Frontend setup
echo "📦 Setting up Frontend..."
cd ai-business-canvas

# Install Node.js dependencies
echo "Installing NPM packages..."
npm install

echo "✅ Setup complete!"
echo ""
echo "🎯 To start the application:"
echo "1. Backend: cd backend && python main.py"
echo "2. Frontend: cd ai-business-canvas && npm start"
echo ""
echo "📋 Access URLs:"
echo "- Frontend: http://localhost:3000"
echo "- Backend API: http://localhost:8000"
echo "- Backend Health: http://localhost:8000/health"