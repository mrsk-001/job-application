# 📋 MASTER DEPLOYMENT CHECKLIST

Complete this checklist to ensure your MERN Job Portal is fully ready for production deployment.

---

## ✅ PHASE 1: Pre-Deployment Verification (Local Testing)

### Code Quality Check
- [ ] No console errors when running backend (`npm install && node backend/index.js`)
- [ ] No console errors when running frontend (`npm run dev`)
- [ ] Vite dev proxy working (frontend can call `/api` endpoints)
- [ ] All files from GitHub repository present locally (76+ files verified)
- [ ] Backend middleware order correct (API routes before static file catch-all)
- [ ] Environment variables use correct names (`CLOUDINARY_API_KEY`, not `CLOUDINARY_KEY`)

### Local Functionality Testing
- [ ] **User Registration (Signup)**
  - [ ] Can fill registration form
  - [ ] Can upload profile photo
  - [ ] Photo uploads to Cloudinary without errors
  - [ ] Redirect to login page after signup
  - [ ] Data saved in MongoDB Atlas

- [ ] **User Authentication (Login)**
  - [ ] Can login with valid credentials
  - [ ] JWT token generated and stored in cookies
  - [ ] Redirect to home page after login
  - [ ] Loading spinner doesn't hang
  - [ ] Shows error message on invalid credentials

- [ ] **Job Management**
  - [ ] Can create job as recruiter
  - [ ] Job details saved to MongoDB
  - [ ] Can browse all jobs as student
  - [ ] Can view job details
  - [ ] Can apply for job
  - [ ] Application saved to MongoDB

### File & Configuration Verification
- [ ] `.env` file exists with all 6 backend variables:
  - [ ] `MONGO_URL`
  - [ ] `JWT_SECRET`
  - [ ] `CLOUDINARY_NAME`
  - [ ] `CLOUDINARY_API_KEY`
  - [ ] `CLOUDINARY_API_SECRET`
  - [ ] `NODE_ENV=production` (for Render)

- [ ] `frontend/.env.production` exists
- [ ] `DEPLOYMENT.md` reviewed
- [ ] `NEXT_STEPS.md` reviewed
- [ ] `FILE_SYNC_CHECKLIST.md` reviewed
- [ ] `.gitignore` includes `.env` (don't commit secrets!)
- [ ] `.env.example` created for reference

### Database & External Services
- [ ] MongoDB Atlas cluster accessible
- [ ] MongoDB IP whitelist includes your computer's IP
- [ ] Cloudinary account active and API keys valid
- [ ] Cloudinary can accept uploads (test locally)
- [ ] All test data can be viewed in MongoDB Atlas dashboard

---

## ✅ PHASE 2: Git Repository Preparation

### Version Control Setup
- [ ] Git repository initialized locally
  ```
  git init
  git config user.name "Your Name"
  git config user.email "your@email.com"
  ```

- [ ] `.gitignore` configured to exclude:
  - [ ] `.env` (contains secrets)
  - [ ] `node_modules/`
  - [ ] `.DS_Store` (macOS)
  - [ ] `dist/` (build output)
  - [ ] `.vscode/` (editor config)

### Code Commit
- [ ] All changes staged: `git add .`
- [ ] Descriptive commit message: `git commit -m "Production ready - all synced files"`
- [ ] Remote repository added: `git remote add origin https://github.com/srishanth689/JOB-PORTAL.git`
- [ ] Code pushed to GitHub: `git push -u origin main`
- [ ] Branch name is `main` (not `master`)
- [ ] All commits visible on GitHub dashboard
- [ ] README.md and documentation files committed

---

## ✅ PHASE 3: Render (Backend) Deployment

### Render Account & Project Setup
- [ ] Render account created at https://render.com
- [ ] GitHub account connected to Render
- [ ] New Web Service created
- [ ] Service name: `mern-job-portal`
- [ ] GitHub repository selected: `srishanth689/JOB-PORTAL`
- [ ] Branch: `main`
- [ ] Region: Selected closest to your users

### Build & Start Configuration
- [ ] Build Command configured:
  ```
  npm install && npm install --prefix frontend && npm run build --prefix frontend
  ```
- [ ] Start Command configured:
  ```
  node backend/index.js
  ```
- [ ] Auto-deploy on push enabled
- [ ] Environment preset: Node.js

### Environment Variables (6 Required)
- [ ] `MONGO_URL` = `mongodb+srv://muppidisrishanth123:Msrishanth2k4@cluster0.gpaylv8.mongodb.net/?appName=Cluster0`
- [ ] `JWT_SECRET` = Strong random string (32+ characters)
- [ ] `CLOUDINARY_NAME` = `dnrtd6pf8`
- [ ] `CLOUDINARY_API_KEY` = `963464563938252`
- [ ] `CLOUDINARY_API_SECRET` = `XOw4I0i-47Siqj83iVu4t45K-rA`
- [ ] `NODE_ENV` = `production`

### Deployment Verification
- [ ] Deployment started and in progress
- [ ] No build errors in Render logs
- [ ] Service status shows "Live"
- [ ] Backend URL obtained (e.g., `https://mern-job-portal.onrender.com`)
- [ ] Backend API responding to requests:
  ```
  curl https://mern-job-portal.onrender.com/api/v1/job/get
  ```
- [ ] Response is valid JSON (even if empty array)

### First-Time Startup Notes
- [ ] First request may take 30+ seconds (Render spins down free tier)
- [ ] Subsequent requests will be faster
- [ ] Check logs for any MongoDB or Cloudinary errors

---

## ✅ PHASE 4: Frontend Configuration Update

### Update API Endpoint URLs
- [ ] Open `frontend/.env.production`
- [ ] Update `VITE_API_BASE_URL` with your Render URL:
  ```
  VITE_API_BASE_URL=https://mern-job-portal.onrender.com/api
  ```
- [ ] Save file
- [ ] Commit and push to GitHub:
  ```
  git add frontend/.env.production
  git commit -m "Update Render backend URL for Vercel deployment"
  git push origin main
  ```

---

## ✅ PHASE 5: Vercel (Frontend) Deployment

### Vercel Account & Project Setup
- [ ] Vercel account created at https://vercel.com
- [ ] GitHub account connected to Vercel
- [ ] New project created
- [ ] Repository selected: `srishanth689/JOB-PORTAL`
- [ ] Project name entered

### Build Configuration
- [ ] Framework: `Vite` selected from dropdown
- [ ] Root Directory: `Mern-Job-Portal-master/frontend` (or adjust if different)
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`
- [ ] Install Command: `npm install` (default)
- [ ] Development Command: `npm run dev` (default)

### Environment Variables (1 Required)
- [ ] `VITE_API_BASE_URL` = `https://mern-job-portal.onrender.com/api`
  (Use the actual URL from Render deployment)

### Deployment Verification
- [ ] Deployment started and in progress
- [ ] No build errors in Vercel logs
- [ ] Deployment shows "Production"
- [ ] Frontend URL obtained (e.g., `https://[your-project].vercel.app`)
- [ ] Frontend accessible from that URL
- [ ] Not showing "Failed to compile" error

---

## ✅ PHASE 6: End-to-End Testing (Production)

### Frontend Access
- [ ] Visit frontend URL in browser
- [ ] Page loads without errors
- [ ] Navbar displays correctly
- [ ] No console errors in DevTools

### Authentication Flow
- [ ] **Signup Test**:
  - [ ] Navigate to signup page
  - [ ] Enter registration details
  - [ ] Upload profile photo
  - [ ] Click "Sign up"
  - [ ] See success message
  - [ ] Redirected to login page
  
- [ ] **Login Test**:
  - [ ] Enter email and password
  - [ ] Click "Log in"
  - [ ] See loading spinner
  - [ ] Spinner resolves (not hanging)
  - [ ] Redirected to home page
  - [ ] User name appears in navbar
  - [ ] Can click "Logout"

### Job Posting Flow (Recruiter)
- [ ] Create second account as "Recruiter"
- [ ] Login with recruiter account
- [ ] Navigate to "Post Job" or Admin panel
- [ ] Fill in job details:
  - [ ] Title
  - [ ] Description
  - [ ] Salary range
  - [ ] Location
  - [ ] Company
  - [ ] Job type
- [ ] Submit job posting
- [ ] See success message
- [ ] Check MongoDB Atlas to verify job saved

### Job Browsing & Application Flow (Student)
- [ ] Create third account as "Job Seeker"
- [ ] Login with student account
- [ ] Navigate to "Jobs" or "Browse"
- [ ] See all posted jobs in list
- [ ] Click on a job to view details
- [ ] Details page shows:
  - [ ] Job title
  - [ ] Company name
  - [ ] Salary
  - [ ] Description
  - [ ] "Apply Now" button
- [ ] Click "Apply Now"
- [ ] See "Application submitted" message
- [ ] Check MongoDB Atlas to verify application saved

### Admin/Recruiter Features
- [ ] Login as recruiter
- [ ] View "Posted Jobs"
- [ ] View "Applicants" for each job
- [ ] See applications from students
- [ ] Applicant details display correctly

### Profile & Updates
- [ ] Update profile information
- [ ] Upload/change profile photo
- [ ] Changes saved successfully
- [ ] Changes visible after logout/login

### File Upload Verification
- [ ] Check Cloudinary dashboard
- [ ] All uploaded images appear
- [ ] Images accessible via HTTPS URLs
- [ ] No broken image links

### Data Persistence
- [ ] Check MongoDB Atlas dashboard
- [ ] Collections present:
  - [ ] `users` (contains registered accounts)
  - [ ] `jobs` (contains posted jobs)
  - [ ] `applications` (contains job applications)
  - [ ] `companies` (if applicable)
- [ ] Data correct and complete

---

## ✅ PHASE 7: Error Handling & Troubleshooting

### Common Issues Checked
- [ ] **Infinite Loading Spinner**: Not present (timeout configured)
- [ ] **API 500 Errors**: Check Render logs for error details
- [ ] **CORS Errors**: Frontend can reach backend API
- [ ] **Database Errors**: MongoDB connection string correct
- [ ] **Cloudinary Errors**: API keys correct and active
- [ ] **Blank Page**: Check Vercel build logs and browser console
- [ ] **Authentication Failures**: Check JWT secret matches on backend

### Performance Checks
- [ ] First load time acceptable (<3 seconds)
- [ ] API responses return within 2-3 seconds
- [ ] No timeout errors on slow connections
- [ ] Images load quickly from Cloudinary

---

## ✅ PHASE 8: Post-Deployment Configuration

### Continuous Deployment
- [ ] Make a small test change to code
- [ ] Commit and push to GitHub
- [ ] Verify automatic redeploy on Render (check logs)
- [ ] Verify automatic redeploy on Vercel (check dashboard)
- [ ] Change visible in production after deployment completes

### Monitoring Setup
- [ ] Added Render to bookmarks for logs
- [ ] Added Vercel to bookmarks for deployments
- [ ] Added MongoDB Atlas to bookmarks for data
- [ ] Added Cloudinary to bookmarks for media
- [ ] Understand how to check logs in each service

### Backup & Security
- [ ] MongoDB Atlas backup schedule verified
- [ ] `.env` file NOT committed to GitHub (check .gitignore)
- [ ] Secrets only in Render/Vercel dashboards, not in code
- [ ] GitHub repository is accessible/owned by you
- [ ] HTTPS enabled on both Render and Vercel (automatic)

---

## ✅ PHASE 9: Documentation & Knowledge Transfer

### Project Documentation
- [ ] `README.md` updated with production URLs
- [ ] `DEPLOYMENT.md` reviewed and understood
- [ ] `NEXT_STEPS.md` bookmarked
- [ ] `FILE_SYNC_CHECKLIST.md` kept for reference
- [ ] `COMMAND_REFERENCE.md` bookmarked for future use
- [ ] Notes created for custom configurations (if any)

### Knowledge Capture
- [ ] Document any custom changes made
- [ ] Record all API endpoints and what they do
- [ ] Note any issues encountered and how resolved
- [ ] Create troubleshooting guide for team
- [ ] Document how to add new features to deployed app

---

## ✅ PHASE 10: Final Sign-Off

### Complete System Verification
- [ ] All 10 phases completed
- [ ] All user flows tested successfully
- [ ] All data persists in MongoDB
- [ ] All uploads work to Cloudinary
- [ ] Both servers (Render & Vercel) operational
- [ ] Automatic deployments verified
- [ ] No critical errors in logs

### Deployment Success
- [ ] ✅ Backend running on Render
- [ ] ✅ Frontend running on Vercel
- [ ] ✅ Both communicating successfully
- [ ] ✅ Authentication working
- [ ] ✅ Database working
- [ ] ✅ File uploads working
- [ ] ✅ Ready for users

### Production URLs Documented
```
Frontend (Vercel):  https://[your-project].vercel.app
Backend (Render):   https://mern-job-portal.onrender.com
API Base URL:       https://mern-job-portal.onrender.com/api
GitHub Repository:  https://github.com/srishanth689/JOB-PORTAL
```

---

## 🎉 CONGRATULATIONS!

Your MERN Job Portal is now **LIVE IN PRODUCTION**!

### Next Steps After Launch
1. Monitor logs for the first 24 hours
2. Gather user feedback
3. Fix any bugs that appear
4. Plan new features
5. Scale infrastructure if needed

### Maintenance Checklist
- [ ] Check logs weekly
- [ ] Update dependencies monthly
- [ ] Backup data regularly
- [ ] Monitor performance metrics
- [ ] Plan for scaling when needed

---

## 📞 Emergency Procedures

### If Frontend is Down
1. Check Vercel dashboard for deployment errors
2. Check GitHub to see latest code
3. Trigger manual redeploy in Vercel
4. Check browser cache (hard refresh: Ctrl+Shift+R)

### If Backend is Down
1. Check Render dashboard for logs
2. Verify MongoDB Atlas is accessible
3. Check if Render service is restarted
4. Look for Cloudinary errors
5. Manually redeploy in Render if needed

### If Users Can't Login
1. Check JWT_SECRET in Render matches code
2. Verify MongoDB user collection exists
3. Check if email/password being sent correctly
4. Test with curl: `curl -X POST https://backend/api/v1/user/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"password"}'`

### If Uploads Fail
1. Check Cloudinary account is active
2. Verify API keys in Render are correct
3. Check Cloudinary dashboard for upload limits
4. Test upload manually in Cloudinary dashboard

---

**Date Deployment Completed**: _______________
**Deployed By**: _______________
**Final Notes**: 

___________________________________________________________

___________________________________________________________

**Signature**: _______________

---

*Keep this checklist for future reference and updates!*

