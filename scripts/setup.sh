#!/bin/bash

# Sentinel Setup Script
# This script sets up the development environment

set -e

echo "🔧 Sentinel Setup"
echo "================="
echo ""

# Check dependencies
echo "📋 Checking dependencies..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed."
    exit 1
fi

if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo "⚠️  Docker is recommended for local development."
fi

echo "✅ Dependencies found"
echo ""

# Setup frontend
echo "📦 Setting up frontend..."
cd apps/web
npm install
echo "✅ Frontend setup complete"
echo ""

# Back to root
cd ../..

# Create .env if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env from .env.example..."
    cp .env.example .env
    echo "✅ .env created"
    echo "⚠️  Don't forget to add your Supabase credentials to .env"
else
    echo "✅ .env already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env with your Supabase credentials (optional for MVP)"
echo "2. Start services: docker-compose up -d"
echo "3. Start frontend: cd apps/web && npm run dev"
echo "4. Open http://localhost:3000"
echo ""
