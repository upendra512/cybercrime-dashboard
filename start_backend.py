#!/usr/bin/env python3
"""
Cybercrime Predictive Analytics Framework - Backend Startup Script
"""

import os
import sys
import subprocess
import time
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8+ is required. Current version:", sys.version)
        sys.exit(1)
    print(f"✅ Python version: {sys.version}")

def install_requirements():
    """Install required packages"""
    backend_dir = Path("backend")
    requirements_file = backend_dir / "requirements.txt"
    
    if not requirements_file.exists():
        print("❌ requirements.txt not found in backend directory")
        sys.exit(1)
    
    print("📦 Installing Python dependencies...")
    try:
        subprocess.run([
            sys.executable, "-m", "pip", "install", "-r", str(requirements_file)
        ], check=True, cwd=backend_dir)
        print("✅ Dependencies installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install dependencies: {e}")
        sys.exit(1)

def create_directories():
    """Create necessary directories"""
    directories = [
        "backend/data",
        "backend/model", 
        "backend/config",
        "backend/logs"
    ]
    
    for directory in directories:
        Path(directory).mkdir(parents=True, exist_ok=True)
        print(f"📁 Created directory: {directory}")

def create_env_file():
    """Create .env file if it doesn't exist"""
    env_file = Path("backend/.env")
    if not env_file.exists():
        env_content = """# Cybercrime Predictive Analytics Framework - Environment Variables
SECRET_KEY=cybercrime-framework-secret-key-2025
DATABASE_URL=sqlite:///./cybercrime.db
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
DEBUG=True
LOG_LEVEL=INFO
CORS_ORIGINS=["http://localhost:3000", "http://127.0.0.1:3000"]
"""
        env_file.write_text(env_content)
        print("📝 Created .env file with default configuration")
    else:
        print("✅ .env file already exists")

def start_server():
    """Start the FastAPI server"""
    print("🚀 Starting Cybercrime Predictive Analytics API...")
    print("📍 Server will be available at: http://127.0.0.1:8000")
    print("📚 API Documentation: http://127.0.0.1:8000/docs")
    print("🔄 Press Ctrl+C to stop the server")
    print("-" * 60)
    
    try:
        # Change to backend directory and start uvicorn
        os.chdir("backend")
        subprocess.run([
            sys.executable, "-m", "uvicorn", 
            "app:app", 
            "--host", "127.0.0.1", 
            "--port", "8000", 
            "--reload"
        ])
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

def main():
    """Main startup function"""
    print("🛡️ Cybercrime Predictive Analytics Framework")
    print("=" * 60)
    print("🚀 Initializing backend server...")
    print()
    
    # Check Python version
    check_python_version()
    
    # Create necessary directories
    create_directories()
    
    # Create .env file
    create_env_file()
    
    # Install requirements
    install_requirements()
    
    print()
    print("✅ Backend setup completed successfully!")
    print()
    
    # Start the server
    start_server()

if __name__ == "__main__":
    main()




