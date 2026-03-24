# Quick Command Reference

## 🚀 Essential Commands for Deployment

### Local Development Commands

**Start Backend Server**
```bash
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main\Mern-Job-Portal-master
npm install
node backend/index.js
```

**Start Frontend Server (in new terminal)**
```bash
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main\Mern-Job-Portal-master\frontend
npm install
npm run dev
```

**Test Backend API**
```powershell
# Get all jobs
curl http://localhost:8000/api/v1/job/get

# Test with Invoke-RestMethod (PowerShell)
Invoke-RestMethod -Uri "http://localhost:8000/api/v1/job/get"
```

### Git Commands (Before Deployment)

**Initialize Git Repository** (if not already initialized)
```bash
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

**Add and Commit All Files**
```bash
git add .
git commit -m "Production ready - MERN job portal with all synced files"
```

**Add Remote Repository**
```bash
git remote add origin https://github.com/srishanth689/JOB-PORTAL.git
```

**Push to GitHub**
```bash
git branch -M main
git push -u origin main
```

**Check Repository Status**
```bash
git status
git log --oneline -5
```

### Build Commands for Production

**Build Backend** (verify locally before deployment)
```bash
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main\Mern-Job-Portal-master
npm install
```

**Build Frontend** (creates optimized production build)
```bash
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main\Mern-Job-Portal-master\frontend
npm install
npm run build
```

**Test Production Build Locally** (optional, requires http-server)
```bash
# Install http-server globally (once)
npm install -g http-server

# Serve the built frontend
http-server ./dist

# Visit http://localhost:8080
```

---

## 📋 Deployment Commands

### Create .env.example (for sharing without secrets)
```bash
cat > .env.example << 'EOF'
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/database?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_12345abcde_change_this_in_production
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NODE_ENV=production
EOF
```

### Create .env File (with actual credentials)
```bash
cat > .env << 'EOF'
MONGO_URL=mongodb+srv://muppidisrishanth123:Msrishanth2k4@cluster0.gpaylv8.mongodb.net/?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_12345abcde_change_this_in_production
CLOUDINARY_NAME=dnrtd6pf8
CLOUDINARY_API_KEY=963464563938252
CLOUDINARY_API_SECRET=XOw4I0i-47Siqj83iVu4t45K-rA
NODE_ENV=production
EOF
```

---

## 🔍 Verification Commands

**Check Node.js Version**
```bash
node --version
# Should be v14+ for compatibility
```

**Check npm Version**
```bash
npm --version
```

**Verify MongoDB Connection** (from within backend)
```javascript
// In Node REPL
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URL);
// Should not throw error
```

**Test Cloudinary Configuration**
```bash
# Check if environment variables are set
echo $env:CLOUDINARY_NAME
echo $env:CLOUDINARY_API_KEY

# Or view all backend env vars
dir env:
```

**List Running Node Processes**
```powershell
Get-Process node -ErrorAction SilentlyContinue | Select-Object ProcessName, Id, Name

# Kill a specific process if needed
Stop-Process -Id 12345
```

---

## 📊 Monitoring Commands (After Deployment)

**Check Render Status** (via curl)
```bash
# Health check
curl https://mern-job-portal.onrender.com/api/v1/job/get

# Should return JSON with jobs array
```

**Test Authentication** (login)
```powershell
$body = @{
    email = "user@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://mern-job-portal.onrender.com/api/v1/user/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

---

## 🛠️ Troubleshooting Commands

**Check Backend Server Status**
```bash
# Check if port 8000 is listening
netstat -ano | findstr :8000

# Check logs in realtime
npm run dev  # instead of node backend/index.js
```

**Check Frontend Server Status**
```bash
# Check if port 5173 is listening
netstat -ano | findstr :5173
```

**View Environment Variables** (Windows PowerShell)
```powershell
# View specific variable
$env:MONGO_URL

# View all environment variables
Get-ChildItem env:

# Temporary set for current session
$env:MONGO_URL="mongodb+srv://..."
```

**Check File Permissions** (if issues with file upload)
```powershell
# Check if directory is writable
Test-Path d:\MERN_JOB_PORTAL\JOB-PORTAL-main\Mern-Job-Portal-master
ls -la d:\MERN_JOB_PORTAL\JOB-PORTAL-main
```

---

## 🗂️ File System Commands

**Navigate Project Structure**
```powershell
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main
ls                          # View root directory
ls Mern-Job-Portal-master   # View project directory
ls Mern-Job-Portal-master\backend       # View backend files
ls Mern-Job-Portal-master\frontend\src  # View frontend source
```

**Find Configuration Files**
```powershell
Get-ChildItem -Recurse -Filter "*.config.*"
Get-ChildItem -Recurse -Filter ".env*"
Get-ChildItem -Recurse -Filter "*.json"
```

**Check File Sizes**
```powershell
Get-ChildItem -Recurse | Where-Object {$_.PSIsContainer -eq $false} | 
  Measure-Object -Property Length -Sum | 
  Select-Object @{Name="TotalSizeMB";Expression={$_.Sum/1MB}}
```

---

## 📦 Package Management

**Update Dependencies** (if needed)
```bash
# Backend
cd Mern-Job-Portal-master
npm update

# Frontend
cd frontend
npm update
```

**Install Specific Package Version**
```bash
# Example: install specific Express version
npm install express@4.18.2
```

**Remove Unused Dependencies**
```bash
# Check for unused packages
npm prune

# Clean npm cache
npm cache clean --force
```

---

## 🔗 Useful URLs

**Local Development**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8000/api/v1/*`
- MongoDB: (Atlas cloud, no local URL needed)

**Production (After Deployment)**
- Frontend: `https://[your-project].vercel.app`
- Backend: `https://mern-job-portal.onrender.com`
- Backend API: `https://mern-job-portal.onrender.com/api/v1/*`

**Management Dashboards**
- Render: `https://dashboard.render.com`
- Vercel: `https://vercel.com/dashboard`
- MongoDB Atlas: `https://cloud.mongodb.com`
- Cloudinary: `https://cloudinary.com/console`

---

## 💾 Backup & Recovery Commands

**Create Local Backup**
```powershell
# Compress project directory
tar -czf mern-job-portal-backup.tar.gz d:\MERN_JOB_PORTAL\JOB-PORTAL-main

# Or using PowerShell
Compress-Archive -Path d:\MERN_JOB_PORTAL\JOB-PORTAL-main -DestinationPath mern-backup.zip
```

**Export MongoDB Data** (for backup)
```bash
mongodump --uri="mongodb+srv://username:password@cluster.mongodb.net" --out=./db-backup
```

---

## 🧹 Cleanup Commands

**Remove Node Modules** (if corrupted, reinstall with `npm install`)
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

**Clear npm Cache**
```bash
npm cache clean --force
```

**Stop All Node Processes**
```powershell
Get-Process node | Stop-Process -Force
```

---

## 📝 Quick Copy-Paste Commands

**Deploy Backend to Render** (Build Command)
```
npm install && npm install --prefix frontend && npm run build --prefix frontend
```

**Deploy Backend to Render** (Start Command)
```
node backend/index.js
```

**Deploy Frontend Build Command**
```
npm run build
```

---

## 🎯 One-Command Deployment Workflow

**Full local testing before deployment**
```bash
# 1. Install backend dependencies
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main\Mern-Job-Portal-master
npm install

# 2. Install frontend dependencies
cd frontend
npm install

# 3. Build frontend for production
npm run build

# 4. Return to root and commit
cd d:\MERN_JOB_PORTAL\JOB-PORTAL-main
git add .
git commit -m "Production ready deployment"
git push origin main

# Now deploy on Render and Vercel!
```

---

## ⚡ Performance Testing Commands

**Test API Response Time**
```powershell
$start = Get-Date
Invoke-RestMethod -Uri "https://mern-job-portal.onrender.com/api/v1/job/get"
$end = Get-Date
($end - $start).TotalMilliseconds
```

**Load Testing** (requires Apache Bench or similar)
```bash
ab -n 100 -c 10 https://mern-job-portal.onrender.com/api/v1/job/get
```

---

This reference guide covers all essential commands for:
✅ Local development
✅ Testing
✅ Deployment
✅ Monitoring
✅ Troubleshooting
✅ Maintenance

Bookmark this file for quick reference during deployment!

