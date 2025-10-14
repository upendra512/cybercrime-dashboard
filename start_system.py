#!/usr/bin/env python3
"""
Cybercrime Predictive Analytics Framework - Complete System Startup Script
"""

import os
import sys
import subprocess
import time
import threading
import signal
from pathlib import Path

class SystemManager:
    def __init__(self):
        self.backend_process = None
        self.frontend_process = None
        self.running = True
        
    def signal_handler(self, signum, frame):
        """Handle Ctrl+C gracefully"""
        print("\n🛑 Shutting down system...")
        self.running = False
        self.stop_all_services()
        sys.exit(0)
    
    def stop_all_services(self):
        """Stop all running services"""
        if self.backend_process:
            print("🛑 Stopping backend server...")
            self.backend_process.terminate()
            try:
                self.backend_process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                self.backend_process.kill()
        
        if self.frontend_process:
            print("🛑 Stopping frontend server...")
            self.frontend_process.terminate()
            try:
                self.frontend_process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                self.frontend_process.kill()
    
    def start_backend(self):
        """Start the backend server in a separate thread"""
        def run_backend():
            try:
                print("🚀 Starting backend server...")
                os.chdir("backend")
                self.backend_process = subprocess.Popen([
                    sys.executable, "-m", "uvicorn", 
                    "app:app", 
                    "--host", "127.0.0.1", 
                    "--port", "8000", 
                    "--reload"
                ])
                self.backend_process.wait()
            except Exception as e:
                print(f"❌ Backend error: {e}")
        
        backend_thread = threading.Thread(target=run_backend, daemon=True)
        backend_thread.start()
        return backend_thread
    
    def start_frontend(self):
        """Start the frontend server in a separate thread"""
        def run_frontend():
            try:
                print("🚀 Starting frontend server...")
                os.chdir("..")  # Go back to root directory
                self.frontend_process = subprocess.Popen(["npm", "start"])
                self.frontend_process.wait()
            except Exception as e:
                print(f"❌ Frontend error: {e}")
        
        frontend_thread = threading.Thread(target=run_frontend, daemon=True)
        frontend_thread.start()
        return frontend_thread
    
    def check_services(self):
        """Check if services are running"""
        backend_running = self.backend_process and self.backend_process.poll() is None
        frontend_running = self.frontend_process and self.frontend_process.poll() is None
        
        return backend_running, frontend_running
    
    def wait_for_services(self):
        """Wait for services to start up"""
        print("⏳ Waiting for services to start...")
        time.sleep(10)  # Give services time to start
        
        backend_running, frontend_running = self.check_services()
        
        if backend_running:
            print("✅ Backend server is running at http://127.0.0.1:8000")
        else:
            print("❌ Backend server failed to start")
        
        if frontend_running:
            print("✅ Frontend server is running at http://localhost:3000")
        else:
            print("❌ Frontend server failed to start")
        
        return backend_running and frontend_running
    
    def monitor_services(self):
        """Monitor services and restart if needed"""
        while self.running:
            time.sleep(30)  # Check every 30 seconds
            
            backend_running, frontend_running = self.check_services()
            
            if not backend_running:
                print("⚠️ Backend server stopped, attempting restart...")
                self.start_backend()
            
            if not frontend_running:
                print("⚠️ Frontend server stopped, attempting restart...")
                self.start_frontend()
    
    def run(self):
        """Main run function"""
        print("🛡️ Cybercrime Predictive Analytics Framework")
        print("=" * 60)
        print("🚀 Starting complete system...")
        print()
        
        # Set up signal handler for graceful shutdown
        signal.signal(signal.SIGINT, self.signal_handler)
        signal.signal(signal.SIGTERM, self.signal_handler)
        
        # Start backend
        backend_thread = self.start_backend()
        
        # Start frontend
        frontend_thread = self.start_frontend()
        
        # Wait for services to start
        if not self.wait_for_services():
            print("❌ Failed to start services")
            self.stop_all_services()
            sys.exit(1)
        
        print()
        print("🎉 System is running successfully!")
        print("📍 Backend API: http://127.0.0.1:8000")
        print("📍 Frontend Dashboard: http://localhost:3000")
        print("📍 API Documentation: http://127.0.0.1:8000/docs")
        print("🔄 Press Ctrl+C to stop all services")
        print("-" * 60)
        
        # Monitor services
        try:
            self.monitor_services()
        except KeyboardInterrupt:
            self.signal_handler(signal.SIGINT, None)

def check_requirements():
    """Check if all requirements are met"""
    print("🔍 Checking system requirements...")
    
    # Check Python version
    if sys.version_info < (3, 8):
        print("❌ Python 3.8+ is required")
        return False
    print(f"✅ Python version: {sys.version}")
    
    # Check if backend directory exists
    if not Path("backend").exists():
        print("❌ Backend directory not found")
        return False
    print("✅ Backend directory found")
    
    # Check if package.json exists
    if not Path("package.json").exists():
        print("❌ package.json not found")
        return False
    print("✅ Frontend configuration found")
    
    # Check if requirements.txt exists
    if not Path("backend/requirements.txt").exists():
        print("❌ Backend requirements.txt not found")
        return False
    print("✅ Backend requirements found")
    
    return True

def install_dependencies():
    """Install all dependencies"""
    print("📦 Installing dependencies...")
    
    # Install Python dependencies
    print("Installing Python dependencies...")
    try:
        subprocess.run([
            sys.executable, "-m", "pip", "install", "-r", "backend/requirements.txt"
        ], check=True)
        print("✅ Python dependencies installed")
    except subprocess.CalledProcessError:
        print("❌ Failed to install Python dependencies")
        return False
    
    # Install npm dependencies
    print("Installing npm dependencies...")
    try:
        subprocess.run(["npm", "install"], check=True)
        print("✅ npm dependencies installed")
    except subprocess.CalledProcessError:
        print("❌ Failed to install npm dependencies")
        return False
    
    return True

def main():
    """Main function"""
    if not check_requirements():
        print("❌ System requirements not met")
        sys.exit(1)
    
    # Ask user if they want to install dependencies
    response = input("📦 Install dependencies? (y/n): ").lower().strip()
    if response == 'y' or response == 'yes':
        if not install_dependencies():
            print("❌ Failed to install dependencies")
            sys.exit(1)
    
    # Create system manager and run
    manager = SystemManager()
    try:
        manager.run()
    except Exception as e:
        print(f"❌ System error: {e}")
        manager.stop_all_services()
        sys.exit(1)

if __name__ == "__main__":
    main()




