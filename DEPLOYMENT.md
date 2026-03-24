# MERN Job Portal - Deployment Guide

Complete step-by-step guide to deploy the MERN Job Portal application to **Render** (backend) and **Vercel** (frontend).

---

## Part 1: Prepare Your Code for Production

### 1.1 Update Frontend Configuration

The frontend's `src/utils/constant.js` has been updated to support environment variables:

```javascript
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
```

- **Development**: Uses `/api` (works with Vite dev proxy)
- **Production**: Uses `VITE_API_BASE_URL` environment variable

### 1.2 Environment Variable Setup

**Backend Environment Variables** (needed for Render):
```
MONGO_URL=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_generate_a_random_string
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NODE_ENV=production
```

**Frontend Environment Variables** (needed for Vercel):
```
VITE_API_BASE_URL=https://your-backend-app.onrender.com/api
```

---

## Part 2: Deploy Backend to Render

### Step 1: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub (recommended) or email
3. Connect your GitHub account to Render

### Step 2: Push Code to GitHub

Ensure your code is pushed to a GitHub repository:

```bash
git add .
git commit -m "Production ready - deployment setup"
git push origin main
```

### Step 3: Create New Web Service on Render

1. Log in to Render dashboard
2. Click **"New +"** → **"Web Service"**
3. Select your GitHub repository `JOB-PORTAL`
4. Fill in the configuration:
   - **Name**: `mern-job-portal` (or your preferred name)
   - **Region**: Choose your closest region
   - **Branch**: `main`
   - **Runtime**: `Node`
   - **Build Command**: 
     ```
     npm install && npm install --prefix frontend && npm run build --prefix frontend
     ```
   - **Start Command**: 
     ```
     node backend/index.js
     ```

### Step 4: Add Environment Variables on Render

In the "Environment" section, add:

```
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/dbname?appName=Cluster0
JWT_SECRET=generate_a_strong_random_string_here_minimum_32_chars
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_api_key_from_cloudinary
CLOUDINARY_API_SECRET=your_api_secret_from_cloudinary
NODE_ENV=production
```

### Step 5: Deploy

1. Click **"Create Web Service"**
2. Render will automatically deploy on every git push to main
3. Wait for build to complete (usually 2-3 minutes)
4. Once deployed, note your backend URL: `https://mern-job-portal.onrender.com`

### Step 6: Verify Backend Deployment

Test your backend API:
```bash
curl https://mern-job-portal.onrender.com/api/v1/job/get
```

You should get a JSON response (might be empty array `[]` if no jobs exist).

---

## Part 3: Deploy Frontend to Vercel

### Step 1: Update Frontend Configuration

Before deploying to Vercel, update the `.env.production` file in the frontend directory:

```
VITE_API_BASE_URL=https://mern-job-portal.onrender.com/api
```

Replace `mern-job-portal` with your actual Render app name.

### Step 2: Update Code and Push to GitHub

```bash
git add frontend/.env.production
git commit -m "Update backend URL for production deployment"
git push origin main
```

### Step 3: Connect Vercel to GitHub

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Log in with GitHub
3. Click **"Add New..."** → **"Project"**
4. Import your `JOB-PORTAL` repository

### Step 4: Configure Vercel Project

1. **Project Settings**:
   - **Framework Preset**: Select `Vite` from the list
   - **Root Directory**: Set to `Mern-Job-Portal-master/frontend` (or `frontend` if you moved it)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

2. **Environment Variables** (in Vercel dashboard):
   - **Name**: `VITE_API_BASE_URL`
   - **Value**: `https://mern-job-portal.onrender.com/api`
   - Click **"Add"**

### Step 5: Deploy

1. Click **"Deploy"**
2. Vercel will build and deploy your frontend
3. Once complete, you'll get a URL like: `https://your-project.vercel.app`

---

## Part 4: Verify Full Deployment

### Test the Production Application

1. **Visit Frontend**: https://your-project.vercel.app
2. **Try Signup**: 
   - Fill in registration form
   - Upload a profile photo
   - Click "Sign up"
   - Should redirect to login page
3. **Try Login**:
   - Enter credentials
   - Should redirect to home page
4. **Create a Job** (as admin/recruiter):
   - Navigate to "Post Job"
   - Fill in job details
   - Submit
5. **Browse Jobs** (as student):
   - Go to "Jobs" page
   - See all posted jobs
   - Click on a job to view details
6. **Apply for Job**:
   - Click "Apply Now"
   - Check MongoDB to verify application was saved

### Troubleshooting

**Frontend can't connect to backend**:
- Verify `VITE_API_BASE_URL` in Vercel environment variables
- Check that Render backend URL is correct
- Test backend URL directly in browser

**Cloudinary upload fails**:
- Verify `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` in Render environment
- Check that the values match exactly in Cloudinary dashboard

**MongoDB connection fails**:
- Verify `MONGO_URL` is correct in Render environment
- Check MongoDB Atlas Network Access whitelist includes Render's IP (Render uses dynamic IPs, so allow 0.0.0.0/0 or use VPN)

**500 errors on login/signup**:
- Check Render logs: Dashboard → Your App → Logs
- Look for error messages about Cloudinary or MongoDB
- Verify all environment variables are set

---

## Part 5: Continuous Deployment

Once set up, both Render and Vercel will automatically deploy when you push to GitHub:

1. Make code changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your message"
   git push origin main
   ```
3. Render and Vercel will automatically redeploy

---

## Useful Render Commands

### View Logs
On Render dashboard, go to Logs tab to see real-time logs.

### Restart Service
On Render dashboard, click "Manual Deploy" to redeploy without code changes.

### Update Environment Variables
Edit in Render dashboard → Environment. Changes take effect on next manual deploy or code push.

---

## Environment Variables Reference

### MongoDB Connection String Format
```
mongodb+srv://username:password@cluster.mongodb.net/database?appName=Cluster0
```

### Generating a Strong JWT Secret
```bash
# On any system with Node.js:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Getting Cloudinary Credentials
1. Log in to [cloudinary.com](https://cloudinary.com)
2. Dashboard → Settings → API Keys
3. Copy:
   - Cloud Name: `CLOUDINARY_NAME`
   - API Key: `CLOUDINARY_API_KEY`
   - API Secret: `CLOUDINARY_API_SECRET`

---

## Production Checklist

- [ ] Backend code pushed to GitHub
- [ ] Render app created and configured
- [ ] All backend environment variables set on Render
- [ ] Backend deployment successful (test API endpoint)
- [ ] Frontend `.env.production` updated with correct backend URL
- [ ] Frontend code pushed to GitHub
- [ ] Vercel project created and configured
- [ ] Vercel `VITE_API_BASE_URL` environment variable set
- [ ] Frontend deployment successful
- [ ] Full end-to-end testing completed:
  - [ ] Signup works
  - [ ] Login works
  - [ ] Create job works
  - [ ] Browse jobs works
  - [ ] Apply for job works
  - [ ] Profile update works
  - [ ] Cloudinary uploads work
  - [ ] Data persists in MongoDB

---

## Support & Troubleshooting

**Common Issues:**

1. **Port already in use**: Change port in `backend/index.js` or kill process using the port
2. **Module not found**: Run `npm install` in both backend and frontend directories
3. **CORS errors**: Verify CORS configuration in `backend/index.js` includes Vercel domain
4. **Blank page on frontend**: Check browser console for errors, check Vercel deployment logs

**Useful Links:**
- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Network Access](https://docs.atlas.mongodb.com/security/ip-access-list/)
- [Cloudinary API Reference](https://cloudinary.com/documentation/cloudinary_references)

---

## Next Steps After Deployment

1. **Monitor Logs**: Check Render logs regularly for errors
2. **Update Database**: Ensure MongoDB backups are configured
3. **Security**: Consider implementing rate limiting and request validation
4. **Analytics**: Add monitoring/analytics to track usage
5. **CDN**: Consider adding CDN for frontend assets on Vercel

