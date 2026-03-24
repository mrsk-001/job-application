# 🚀 STEP-BY-STEP DEPLOYMENT GUIDE FOR YOUR PROJECT

**Status**: Your code is on GitHub ✅  
**Goal**: Deploy backend to Render, frontend to Vercel  
**Estimated Time**: 20–30 minutes total

---

## PART 1: DEPLOY BACKEND TO RENDER

### Step 1.1: Create Render Account
1. Go to https://render.com
2. Click **"Sign Up"**
3. Choose **"Sign up with GitHub"** (recommended — connects to your GitHub repo)
4. Authorize and complete signup

### Step 1.2: Create Web Service
1. In Render dashboard, click **"New +"** button (top left)
2. Select **"Web Service"**
3. Choose your repository: **`srishanth689/JOB-PORTAL`**
4. Click **"Connect"**

### Step 1.3: Configure Web Service Settings

**Fill in these exact values:**

| Field | Value |
|-------|-------|
| **Name** | `mern-job-portal` |
| **Environment** | `Node` |
| **Region** | (Select closest to you, e.g., `Ohio` or `Frankfurt`) |
| **Branch** | `main` |
| **Build Command** | `npm install && npm install --prefix frontend && npm run build --prefix frontend` |
| **Start Command** | `cd Mern-Job-Portal-master && node backend/index.js` |

⚠️ **Important**: In the "Root Directory" field, you may need to leave it blank or set it to `.` (dot). Render should auto-detect.

**Note (fix for build error - installs devDependencies):**
Render sets `NODE_ENV=production` for running services which makes `npm install` skip devDependencies. The frontend needs `vite` (a devDependency) to run the `build` script. Use a build command that explicitly installs frontend devDependencies before building.

Recommended build command (copy-paste into Render):

```
cd Mern-Job-Portal-master && npm install && NPM_CONFIG_PRODUCTION=false npm install --prefix frontend && npm run build --prefix frontend
```

Alternative (explicitly run install inside frontend):

```
cd Mern-Job-Portal-master && npm install && cd frontend && NPM_CONFIG_PRODUCTION=false npm install && npm run build
```

Either approach ensures `vite` (and other devDependencies) are installed for the build step and prevents the `sh: 1: vite: not found` error seen in your Render logs.

### Step 1.4: Add Environment Variables to Render

Scroll down to **"Environment"** section and add these 6 variables **exactly**:

```
MONGO_URL=mongodb+srv://muppidisrishanth123:Msrishanth2k4@cluster0.gpaylv8.mongodb.net/?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_12345abcde_change_this_in_production
CLOUDINARY_NAME=dnrtd6pf8
CLOUDINARY_API_KEY=963464563938252
CLOUDINARY_API_SECRET=XOw4I0i-47Siqj83iVu4t45K-rA
NODE_ENV=production
```

**How to add each variable:**
1. Click **"Add Environment Variable"**
2. Paste the key name in left field (e.g., `MONGO_URL`)
3. Paste the value in right field
4. Repeat for all 6 variables
5. Click **"Create Web Service"**

### Step 1.5: Wait for Deployment
- Render will start building (you'll see logs in real-time)
- Build takes ~3–5 minutes
- Wait until you see: **"Your service is live"** ✅
- **Copy your Render URL** (looks like: `https://mern-job-portal.onrender.com`)

**Keep this URL — you'll need it for Vercel!**

### Step 1.6: Quick Backend Test
Open your browser and go to:
```
https://mern-job-portal.onrender.com/api/v1/job/get
```
You should see a JSON response (may be empty `[]` or have data). If you see JSON, backend is working! ✅

---

## PART 2: DEPLOY FRONTEND TO VERCEL

### Step 2.1: Create Vercel Account
1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize and complete signup

### Step 2.2: Import Your Repository
1. In Vercel dashboard, click **"Add New ..."** (top left)
2. Select **"Project"**
3. Under **"Import Git Repository"**, search for: `JOB-PORTAL`
4. Click **"Import"**

### Step 2.3: Configure Project Settings

On the **"Configure Project"** page, fill in:

| Field | Value |
|-------|-------|
| **Project Name** | `mern-job-portal` (or your choice) |
| **Framework** | `Vite` |
| **Root Directory** | `Mern-Job-Portal-master/frontend` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

### Step 2.4: Add Environment Variable

Scroll down to **"Environment Variables"** and add:

| Key | Value |
|-----|-------|
| `VITE_API_BASE_URL` | `https://mern-job-portal.onrender.com/api` |

⚠️ **Replace `mern-job-portal` with your actual Render URL if different!**

Example: If your Render URL is `https://my-backend.onrender.com`, use:
```
VITE_API_BASE_URL=https://my-backend.onrender.com/api
```

### Step 2.5: Deploy
1. Click **"Deploy"** button
2. Wait ~2–3 minutes for build to complete
3. Once deployed, you'll see: **"Congratulations!"** ✅
4. Click the preview link to open your live site

**Copy your Vercel URL** (looks like: `https://mern-job-portal.vercel.app`)

---

## PART 3: VERIFY EVERYTHING WORKS

### Test 3.1: Frontend Loads
Open your **Vercel URL** in browser. You should see:
- ✅ Job portal homepage loads
- ✅ Navigation bar visible
- ✅ No errors in browser console (press F12 to check)

### Test 3.2: Signup
1. Click **"Sign Up"** on frontend
2. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `Test1234`
   - Phone: `9876543210`
   - Role: Select **"Recruiter"** or **"Job Seeker"**
3. Upload a profile photo
4. Click **"Sign Up"**
5. Should redirect to **login page** ✅

### Test 3.3: Login
1. Enter the email and password you just created
2. Click **"Log In"**
3. Should redirect to **home page** and show your name in navbar ✅

### Test 3.4: Create a Job (if logged in as Recruiter)
1. Click **"Post Job"** or go to admin panel
2. Fill in job details (title, salary, location, etc.)
3. Click **"Post"**
4. Should see success message ✅

### Test 3.5: Check Backend API Directly
Open this in browser (replace with your Render URL):
```
https://mern-job-portal.onrender.com/api/v1/job/get
```
Should return JSON with jobs (or empty array `[]`). ✅

---

## 🎯 TROUBLESHOOTING

### Backend not responding
- Check Render logs: Go to Render dashboard → Click your service → Logs tab
- Look for errors related to MongoDB or environment variables
- Verify all 6 env vars are set correctly in Render

### Frontend shows "Cannot connect to API"
- Open browser DevTools (F12) → Network tab
- Look for requests to `/api/v1/*`
- Check that `VITE_API_BASE_URL` in Vercel environment variable is correct
- Verify the Render backend is running (test in browser)

### CORS errors
- Should not happen if configured correctly
- Double-check backend CORS origin in `backend/index.js` allows Vercel domain
- May need to adjust if frontend URL changes

### Slow first load on Render
- Render free tier spins down after 15 min of inactivity
- First request takes 30+ seconds to wake up
- This is normal — subsequent requests are fast

---

## 📋 QUICK REFERENCE: WHAT TO COPY-PASTE

### Render Web Service — Build & Start Commands
**Build Command:**
```
npm install && npm install --prefix frontend && npm run build --prefix frontend
```

**Start Command (safer - ensures correct working directory):**
```
cd Mern-Job-Portal-master && node backend/index.js
```

### Render Environment Variables (all 6)
```
MONGO_URL=mongodb+srv://muppidisrishanth123:Msrishanth2k4@cluster0.gpaylv8.mongodb.net/?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_12345abcde_change_this_in_production
CLOUDINARY_NAME=dnrtd6pf8
CLOUDINARY_API_KEY=963464563938252
CLOUDINARY_API_SECRET=XOw4I0i-47Siqj83iVu4t45K-rA
NODE_ENV=production
```

### Vercel Environment Variable
```
VITE_API_BASE_URL=https://mern-job-portal.onrender.com/api
```
(Replace URL with your actual Render URL)

---

## ✅ SUCCESS CHECKLIST

After following all steps, verify:
- [ ] Render deployment shows "Your service is live"
- [ ] Vercel deployment shows "Congratulations!"
- [ ] Backend API responds with JSON at `/api/v1/job/get`
- [ ] Frontend loads without errors
- [ ] Can signup with profile photo
- [ ] Can login with credentials
- [ ] Jobs appear on frontend after creation
- [ ] No console errors (F12 in browser)

---

## 🎊 YOU'RE LIVE!

Your MERN Job Portal is now live on the internet! 🌍

**Frontend**: `https://mern-job-portal.vercel.app` (your actual Vercel URL)  
**Backend**: `https://mern-job-portal.onrender.com` (your actual Render URL)  
**GitHub**: `https://github.com/srishanth689/JOB-PORTAL`

Share your frontend URL with friends to test the app!

---

## 📞 NEED HELP?

If something doesn't work:
1. Check browser console (F12) for error messages
2. Check Render logs in dashboard
3. Check Vercel deployment logs in dashboard
4. Review `DEPLOYMENT.md` in your GitHub repo for detailed troubleshooting

Good luck! 🚀

