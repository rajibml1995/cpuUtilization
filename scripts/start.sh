#!/bin/bash

# Start script for Node CPU Monitor

echo " Starting Node CPU Monitor..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo " Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if PM2 is installed
if ! command -v pm2 &> /dev/null; then
    echo " Installing PM2..."
    npm install -g pm2
fi

# Install dependencies
echo " Installing dependencies..."
npm install

# Create logs directory
mkdir -p logs

# Start the application with PM2
echo "🔧 Starting application with PM2..."
pm2 start ecosystem.config.js

echo " Application started!"
echo " View logs: pm2 logs"
echo " Stop application: pm2 stop all"