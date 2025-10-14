#!/usr/bin/env python3
"""
Cybercrime Predictive Analytics Framework - Frontend Startup Script
"""

import os
import sys
import subprocess
import time
from pathlib import Path

def check_node_version():
    """Check if Node.js is installed and version is compatible"""
    try:
        result = subprocess.run(["node", "--version"], capture_output=True, text=True)
        if result.returncode == 0:
            version = result.stdout.strip()
            print(f"✅ Node.js version: {version}")
            return True
        else:
            print("❌ Node.js not found")
            return False
    except FileNotFoundError:
        print("❌ Node.js not found. Please install Node.js 16+ from https://nodejs.org/")
        return False

def check_npm_version():
    """Check if npm is installed"""
    try:
        result = subprocess.run(["npm", "--version"], capture_output=True, text=True)
        if result.returncode == 0:
            version = result.stdout.strip()
            print(f"✅ npm version: {version}")
            return True
        else:
            print("❌ npm not found")
            return False
    except FileNotFoundError:
        print("❌ npm not found. Please install npm")
        return False

def install_dependencies():
    """Install npm dependencies"""
    package_json = Path("package.json")
    if not package_json.exists():
        print("❌ package.json not found in current directory")
        sys.exit(1)
    
    print("📦 Installing npm dependencies...")
    try:
        subprocess.run(["npm", "install"], check=True)
        print("✅ Dependencies installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install dependencies: {e}")
        sys.exit(1)

def start_react_app():
    """Start the React development server"""
    print("🚀 Starting Cybercrime Predictive Analytics Dashboard...")
    print("📍 Dashboard will be available at: http://localhost:3000")
    print("🔄 Press Ctrl+C to stop the server")
    print("-" * 60)
    
    try:
        subprocess.run(["npm", "start"])
    except KeyboardInterrupt:
        print("\n🛑 Frontend server stopped by user")
    except Exception as e:
        print(f"❌ Error starting frontend server: {e}")
        sys.exit(1)

def main():
    """Main startup function"""
    print("🛡️ Cybercrime Predictive Analytics Framework")
    print("=" * 60)
    print("🚀 Initializing frontend dashboard...")
    print()
    
    # Check Node.js and npm
    if not check_node_version():
        sys.exit(1)
    
    if not check_npm_version():
        sys.exit(1)
    
    # Install dependencies
    install_dependencies()
    
    print()
    print("✅ Frontend setup completed successfully!")
    print()
    
    # Start the React app
    start_react_app()

if __name__ == "__main__":
    main()




