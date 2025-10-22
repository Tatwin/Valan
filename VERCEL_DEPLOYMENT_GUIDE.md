# Vercel Deployment Guide for LICORD

Complete guide to deploy your LICORD Student Attendance System to Vercel.

## 🎯 Overview

You'll deploy two separate services on Vercel:
1. **Backend API** - Node.js/Express server
2. **Frontend** - React/Vite application

Both will connect to your **MongoDB Atlas** database.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] MongoDB Atlas cluster set up and running ([see backend/MONGODB_ATLAS_SETUP.md](backend/MONGODB_ATLAS_SETUP.md))
- [ ] MongoDB Atlas connection string ready
- [ ] GitHub account (for connecting to Vercel)
- [ ] Vercel account (free tier available)
- [ ] Your code pushed to a GitHub repository

---

## 🚀 Part 1: Deploy Backend to Vercel

### Step 1: Prepare Your GitHub Repository

1. **Commit all changes:**
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Ensure `.env` is in `.gitignore`** (it should be already)
   ```bash
   # Check if .env is ignored
   cat backend/.gitignore
   ```

### Step 2: Deploy Backend on Vercel

1. **Go to Vercel:**
   - Visit https://vercel.com
   - Click "Sign Up" or "Login"
   - Choose "Continue with GitHub"

2. **Import Backend Project:**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Click "Import"

3. **Configure Backend Project:**
   
   **Project Settings:**
   - **Framework Preset:** Other
   - **Root Directory:** Click "Edit" → Select `backend` folder
   - **Build Command:** Leave empty or use `npm install`
   - **Output Directory:** Leave empty
   - **Install Command:** `npm install`

4. **Add Environment Variables:**
   
   Click "Environment Variables" and add these:
   
   ```
   MONGODB_URI
   mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/licord?retryWrites=true&w=majority
   
   JWT_SECRET
   your_super_secret_jwt_key_change_this_in_production
   
   JWT_EXPIRE
   7d
   
   NODE_ENV
   production
   
   PORT
   5000
   
   FRONTEND_URL
   https://your-frontend.vercel.app
   ```
   
   **⚠️ Important:**
   - Replace `YOUR_USERNAME`, `YOUR_PASSWORD`, `YOUR_CLUSTER` with your actual MongoDB Atlas credentials
   - Generate a strong JWT_SECRET (min 32 characters)
   - You'll update `FRONTEND_URL` later after deploying the frontend

5. **Deploy:**
   - Click "Deploy"
   - Wait for deployment to complete (1-3 minutes)
   - Copy your backend URL (e.g., `https://licord-backend.vercel.app`)

6. **Test Backend Deployment:**
   
   Visit: `https://your-backend-url.vercel.app/api/health`
   
   You should see:
   ```json
   {
     "success": true,
     "message": "LICORD API is running",
     "timestamp": "2024-..."
   }
   ```

### Step 3: Seed Your Database (Optional)

You can seed your database from your local machine:

```bash
cd backend

# Create a temporary .env file with your production MongoDB URI
# Then run:
npm run seed
```

Or seed it via Vercel CLI (see Advanced Options below).

---

## 🎨 Part 2: Deploy Frontend to Vercel

### Step 1: Update Frontend Environment Configuration

Your frontend needs to know where the backend is. You'll set this in Vercel.

### Step 2: Deploy Frontend on Vercel

1. **Import Frontend Project:**
   - In Vercel dashboard, click "Add New..." → "Project"
   - Select the same GitHub repository
   - Click "Import"

2. **Configure Frontend Project:**
   
   **Project Settings:**
   - **Project Name:** `licord-frontend` (or your preferred name)
   - **Framework Preset:** Vite
   - **Root Directory:** Click "Edit" → Select `frontend` folder
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

3. **Add Environment Variables:**
   
   Click "Environment Variables" and add:
   
   ```
   VITE_API_URL
   https://your-backend-url.vercel.app/api
   ```
   
   **Replace** `your-backend-url.vercel.app` with your actual backend URL from Part 1, Step 5.
   
   **Example:**
   ```
   VITE_API_URL
   https://licord-backend.vercel.app/api
   ```

4. **Deploy:**
   - Click "Deploy"
   - Wait for deployment to complete (1-3 minutes)
   - Copy your frontend URL (e.g., `https://licord-frontend.vercel.app`)

### Step 3: Update Backend CORS Configuration

Now that you have your frontend URL, update your backend:

1. **Go to Backend Project in Vercel:**
   - Select your backend project
   - Go to "Settings" → "Environment Variables"

2. **Update FRONTEND_URL:**
   - Find the `FRONTEND_URL` variable
   - Click "Edit"
   - Update to your actual frontend URL: `https://your-frontend-url.vercel.app`
   - Click "Save"

3. **Redeploy Backend:**
   - Go to "Deployments" tab
   - Click the "..." menu on the latest deployment
   - Click "Redeploy"
   - Check "Use existing Build Cache"
   - Click "Redeploy"

---

## ✅ Part 3: Verify Deployment

### Test Your Application

1. **Visit your frontend URL:**
   ```
   https://your-frontend-url.vercel.app
   ```

2. **Try logging in:**
   
   **Admin:**
   - Email: `licet@licord.com`
   - Password: `licet123`
   
   **Teacher:**
   - Email: `valan@licord.com`
   - Password: `valan123`
   
   **Student:**
   - Email: `sarath@student.licord.com`
   - Password: `sarath123`

3. **Check all features work:**
   - [ ] Login/Logout
   - [ ] Dashboard loads
   - [ ] Can view attendance
   - [ ] Can create/edit records (admin/teacher)
   - [ ] QR code generation works
   - [ ] Theme toggle works

### Troubleshooting

**If login doesn't work:**
1. Check browser console for errors
2. Verify `VITE_API_URL` is set correctly
3. Check backend logs in Vercel dashboard
4. Ensure database was seeded

**If "Network Error" appears:**
1. Verify backend is deployed and running
2. Check CORS settings (FRONTEND_URL must match your frontend domain)
3. Visit backend health endpoint to ensure it's accessible

**If database connection fails:**
1. Check MongoDB Atlas Network Access includes Vercel IPs (use 0.0.0.0/0)
2. Verify MONGODB_URI is correct in backend environment variables
3. Check MongoDB Atlas logs

---

## 🔧 Configuration Summary

### Backend Environment Variables

| Variable | Example Value | Description |
|----------|---------------|-------------|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster.net/licord?retryWrites=true&w=majority` | MongoDB Atlas connection string |
| `JWT_SECRET` | `your_32_char_secret_key_here_abc123` | Secret for JWT tokens (min 32 chars) |
| `JWT_EXPIRE` | `7d` | JWT token expiration time |
| `NODE_ENV` | `production` | Environment mode |
| `PORT` | `5000` | Server port (Vercel handles this) |
| `FRONTEND_URL` | `https://licord-frontend.vercel.app` | Your frontend URL for CORS |

### Frontend Environment Variables

| Variable | Example Value | Description |
|----------|---------------|-------------|
| `VITE_API_URL` | `https://licord-backend.vercel.app/api` | Backend API URL |

---

## 🔒 Security Best Practices

### For Production:

1. **Strong Credentials:**
   ```bash
   # Generate a secure JWT_SECRET
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

2. **MongoDB Atlas Security:**
   - ✅ Use strong database password
   - ✅ Enable IP whitelisting (0.0.0.0/0 for Vercel, or specific IPs)
   - ✅ Enable MongoDB Atlas monitoring
   - ✅ Set up automated backups

3. **Environment Variables:**
   - ✅ Never commit `.env` files
   - ✅ Use different credentials for dev/prod
   - ✅ Rotate secrets regularly

4. **CORS Configuration:**
   - ✅ Set specific frontend URL (not *)
   - ✅ Update when changing domains

---

## 🚀 Advanced Options

### Option 1: Deploy Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy Backend:**
   ```bash
   cd backend
   vercel
   # Follow the prompts
   # Set environment variables when prompted
   ```

4. **Deploy Frontend:**
   ```bash
   cd ../frontend
   vercel
   # Follow the prompts
   ```

### Option 2: Automatic Deployments

**Enable automatic deployments on Git push:**

1. In Vercel dashboard, go to project settings
2. Go to "Git" section
3. Enable "Automatic deployments for Git pushes"

Now every push to `main` branch will trigger a new deployment!

### Option 3: Preview Deployments

Vercel automatically creates preview deployments for pull requests:
- Each PR gets a unique URL
- Test changes before merging
- Perfect for team collaboration

---

## 📊 Monitoring & Logs

### View Logs in Vercel

1. **Backend Logs:**
   - Go to backend project
   - Click "Deployments"
   - Click on a deployment
   - View "Runtime Logs"

2. **Frontend Logs:**
   - Go to frontend project
   - Click "Deployments"
   - Click on a deployment
   - View "Build Logs"

### Monitor MongoDB Atlas

1. Go to MongoDB Atlas dashboard
2. Click "Metrics" to see database activity
3. Set up alerts for issues
4. Monitor connection count and performance

---

## 🔄 Updating Your Deployment

### Update Code:

1. **Make changes locally**
2. **Test locally:**
   ```bash
   # Backend
   cd backend && npm run dev
   
   # Frontend (new terminal)
   cd frontend && npm run dev
   ```

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "Your update message"
   git push origin main
   ```

4. **Vercel auto-deploys** (if auto-deploy is enabled)

### Update Environment Variables:

1. Go to Vercel dashboard
2. Select your project
3. Go to "Settings" → "Environment Variables"
4. Edit or add variables
5. Redeploy for changes to take effect

---

## 🌐 Custom Domain (Optional)

### Add Your Own Domain:

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Settings" → "Domains"
   - Click "Add Domain"
   - Enter your domain (e.g., `licord.yourdomain.com`)

2. **Update DNS Records:**
   - Follow Vercel's instructions
   - Add CNAME or A record to your DNS provider
   - Wait for DNS propagation (can take up to 48 hours)

3. **Update Environment Variables:**
   - Update `FRONTEND_URL` in backend to your custom domain
   - Redeploy backend

4. **SSL is automatic** - Vercel provides free SSL certificates!

---

## 📱 Mobile Access & QR Scanner

### HTTPS for QR Scanner:

✅ Vercel provides HTTPS by default  
✅ QR scanner will work on mobile devices  
✅ Camera access is permitted on HTTPS sites

**Test on mobile:**
1. Open your frontend URL on mobile browser
2. Login as student
3. Go to "Scan QR"
4. Allow camera access
5. Scan a QR code generated by a teacher

---

## ❓ Common Issues & Solutions

### Issue 1: "Application Error"

**Symptoms:** Backend shows "Application Error"

**Solutions:**
1. Check Runtime Logs in Vercel
2. Verify all environment variables are set
3. Check MongoDB connection string is correct
4. Ensure MongoDB Atlas network access allows Vercel (0.0.0.0/0)

### Issue 2: CORS Errors

**Symptoms:** Frontend shows CORS errors in console

**Solutions:**
1. Verify `FRONTEND_URL` in backend matches your frontend URL exactly
2. Include protocol: `https://` not just `www.`
3. No trailing slash in the URL
4. Redeploy backend after changing environment variables

### Issue 3: Environment Variables Not Working

**Symptoms:** Variables undefined in application

**Solutions:**
1. Frontend variables must start with `VITE_`
2. Redeploy after adding/changing variables
3. Check spelling and case sensitivity
4. View deployment logs to confirm variables are loaded

### Issue 4: Build Fails

**Symptoms:** Deployment fails during build

**Solutions:**
1. Check build logs for specific error
2. Verify all dependencies are in `package.json`
3. Test build locally: `npm run build`
4. Check Node.js version compatibility

### Issue 5: Database Connection Timeout

**Symptoms:** Can't connect to MongoDB

**Solutions:**
1. MongoDB Atlas → Network Access → Add `0.0.0.0/0`
2. Check connection string format
3. URL-encode special characters in password
4. Verify cluster is active (not paused)

---

## 🎓 Tips & Best Practices

### Performance:

1. **Enable Vercel Analytics:**
   - Go to project settings
   - Enable "Analytics"
   - Monitor performance metrics

2. **Optimize Images:**
   - Use Vercel's Image Optimization
   - Compress images before upload

3. **Caching:**
   - Vercel automatically caches static assets
   - Use appropriate cache headers

### Development Workflow:

1. **Use Git Branches:**
   ```bash
   git checkout -b feature/new-feature
   # Make changes
   git push origin feature/new-feature
   # Create PR - Vercel creates preview deployment
   ```

2. **Environment-specific Settings:**
   - Development: `http://localhost:5173`
   - Production: `https://your-app.vercel.app`

3. **Test Before Deploying:**
   - Always test locally first
   - Use preview deployments for team review
   - Merge to main only after testing

---

## 📞 Support & Resources

### Official Documentation:
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas with Vercel](https://vercel.com/guides/deploying-a-mongodb-powered-api-with-node-and-vercel)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html#vercel)

### Your Project Documentation:
- Backend Setup: `backend/MONGODB_ATLAS_SETUP.md`
- Quick Start: `backend/QUICK_START.md`
- Main README: `README.md`

### Vercel Support:
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Vercel Discord](https://vercel.com/discord)

---

## ✅ Deployment Checklist

### Pre-Deployment:
- [ ] MongoDB Atlas cluster created and configured
- [ ] Database seeded with initial data
- [ ] Code tested locally
- [ ] All changes committed to GitHub
- [ ] `.env` files are in `.gitignore`

### Backend Deployment:
- [ ] Vercel account created
- [ ] Backend project imported
- [ ] Root directory set to `backend`
- [ ] All environment variables added
- [ ] Backend deployed successfully
- [ ] Health endpoint returns success
- [ ] Backend URL copied

### Frontend Deployment:
- [ ] Frontend project imported
- [ ] Root directory set to `frontend`
- [ ] Framework preset set to Vite
- [ ] `VITE_API_URL` set to backend URL
- [ ] Frontend deployed successfully
- [ ] Frontend URL copied

### Post-Deployment:
- [ ] Updated `FRONTEND_URL` in backend
- [ ] Redeployed backend
- [ ] Tested login functionality
- [ ] Verified all features work
- [ ] Checked mobile responsiveness
- [ ] QR scanner tested on HTTPS

### Optional:
- [ ] Custom domain configured
- [ ] Analytics enabled
- [ ] Automatic deployments configured
- [ ] Team members added

---

## 🎉 Congratulations!

Your LICORD application is now live on Vercel! 🚀

**Next Steps:**
1. Share your application URL with users
2. Monitor performance in Vercel dashboard
3. Set up MongoDB Atlas alerts
4. Consider adding a custom domain
5. Keep your dependencies updated

**Your Live URLs:**
- Frontend: `https://your-frontend.vercel.app`
- Backend API: `https://your-backend.vercel.app/api`
- Health Check: `https://your-backend.vercel.app/api/health`

---

**Need help?** Check the troubleshooting section or refer to the official Vercel documentation.

**Made with ❤️ for LICORD**

*Last Updated: October 2024*

