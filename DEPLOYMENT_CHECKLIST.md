# 📋 Vercel Deployment Checklist

Simple checklist to deploy LICORD to Vercel. Print this and check off each step!

---

## ☁️ Pre-Deployment Setup

### MongoDB Atlas
- [ ] Created MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
- [ ] Created free M0 cluster
- [ ] Created database user (username & password saved)
- [ ] Added Network Access: 0.0.0.0/0
- [ ] Copied connection string
- [ ] Connection string format: `mongodb+srv://user:pass@cluster.net/licord?retryWrites=true&w=majority`

### GitHub
- [ ] All code committed to Git
- [ ] Pushed to GitHub repository
- [ ] Verified `.env` is in `.gitignore`

### Vercel Account
- [ ] Created Vercel account at https://vercel.com
- [ ] Connected GitHub account

---

## 🔧 Backend Deployment

### Import & Configure
- [ ] Went to https://vercel.com/new
- [ ] Imported GitHub repository
- [ ] Set Root Directory: `backend`
- [ ] Framework: Other

### Environment Variables (Add all 6)
- [ ] `MONGODB_URI` = `mongodb+srv://...`
- [ ] `JWT_SECRET` = `your_secret_key_min_32_chars`
- [ ] `JWT_EXPIRE` = `7d`
- [ ] `NODE_ENV` = `production`
- [ ] `PORT` = `5000`
- [ ] `FRONTEND_URL` = `https://PLACEHOLDER.vercel.app` (temporary)

### Deploy
- [ ] Clicked "Deploy"
- [ ] Deployment succeeded
- [ ] Copied backend URL: `________________________________`
- [ ] Tested health endpoint: `YOUR_BACKEND_URL/api/health`
- [ ] Received JSON response with `"success": true`

---

## 🎨 Frontend Deployment

### Import & Configure
- [ ] Went to https://vercel.com/new
- [ ] Imported **same** GitHub repository
- [ ] Set Root Directory: `frontend`
- [ ] Framework: Vite (should auto-detect)

### Environment Variables (Add 1)
- [ ] `VITE_API_URL` = `YOUR_BACKEND_URL/api`
  - Example: `https://licord-backend-xyz.vercel.app/api`

### Deploy
- [ ] Clicked "Deploy"
- [ ] Deployment succeeded
- [ ] Copied frontend URL: `________________________________`
- [ ] Opened frontend URL in browser
- [ ] Page loads (even if login doesn't work yet)

---

## 🔄 Update Backend CORS

### Update Environment Variable
- [ ] Went to Vercel → Backend Project
- [ ] Settings → Environment Variables
- [ ] Found `FRONTEND_URL`
- [ ] Edited to actual frontend URL
- [ ] Saved changes

### Redeploy
- [ ] Went to Deployments tab
- [ ] Clicked "..." on latest deployment
- [ ] Clicked "Redeploy"
- [ ] Redeployment succeeded

---

## 💾 Seed Database

### From Local Machine
- [ ] Opened terminal in project folder
- [ ] Navigated to backend: `cd backend`
- [ ] Created temporary `.env` with production MongoDB URI
- [ ] Ran: `npm run seed`
- [ ] Saw "Database seeded successfully!" message
- [ ] Deleted temporary `.env` file

---

## ✅ Testing

### Basic Tests
- [ ] Opened frontend URL
- [ ] No console errors on homepage
- [ ] Login page loads correctly

### Login Test - Admin
- [ ] Entered email: `licet@licord.com`
- [ ] Entered password: `licet123`
- [ ] Successfully logged in
- [ ] Admin dashboard loads
- [ ] Can see statistics/data

### Login Test - Teacher
- [ ] Logged out from admin
- [ ] Entered email: `valan@licord.com`
- [ ] Entered password: `valan123`
- [ ] Successfully logged in
- [ ] Teacher dashboard loads
- [ ] Can see classes

### Login Test - Student
- [ ] Logged out from teacher
- [ ] Entered email: `sarath@student.licord.com`
- [ ] Entered password: `sarath123`
- [ ] Successfully logged in
- [ ] Student dashboard loads
- [ ] Can see attendance data

### Feature Tests
- [ ] Theme toggle works (dark/light mode)
- [ ] Navigation works (switching between pages)
- [ ] Can view attendance records
- [ ] QR code generation works (teacher)
- [ ] Charts/graphs display correctly
- [ ] Mobile responsive (test on phone)

---

## 🔒 Security Checks

### Production Security
- [ ] Generated secure JWT_SECRET (32+ characters)
- [ ] Updated JWT_SECRET in Vercel backend
- [ ] Redeployed backend
- [ ] MongoDB password is strong (12+ characters)
- [ ] No `.env` files committed to Git
- [ ] CORS `FRONTEND_URL` matches exact frontend domain
- [ ] HTTPS working on both frontend and backend

---

## 📝 Document Your URLs

**Write down your live URLs:**

```
Frontend: https://________________________________.vercel.app

Backend: https://________________________________.vercel.app

Health Check: https://________________________________.vercel.app/api/health

MongoDB Cluster: cluster0.________________________________.mongodb.net
```

**Admin Login:**
- Email: `licet@licord.com`
- Password: `licet123`

**Teacher Login:**
- Email: `valan@licord.com`
- Password: `valan123`

**Student Login:**
- Email: `sarath@student.licord.com`
- Password: `sarath123`

---

## 🎯 Optional Enhancements

### Auto-Deploy
- [ ] Vercel → Project Settings → Git
- [ ] Enabled "Automatic deployments for Git pushes"
- [ ] Test: Make a small change, push to GitHub
- [ ] Vercel automatically deploys

### Custom Domain
- [ ] Project Settings → Domains
- [ ] Added custom domain
- [ ] Updated DNS records
- [ ] Updated `FRONTEND_URL` in backend
- [ ] Redeployed backend
- [ ] SSL certificate issued (automatic)

### Monitoring
- [ ] Enabled Vercel Analytics
- [ ] Set up MongoDB Atlas alerts
- [ ] Bookmarked Vercel deployment logs
- [ ] Bookmarked MongoDB Atlas metrics

---

## 🆘 Troubleshooting Completed

If you encountered issues, check what you fixed:

- [ ] CORS error → Fixed `FRONTEND_URL` in backend
- [ ] Database error → Fixed MongoDB Network Access (0.0.0.0/0)
- [ ] Login fails → Seeded database with `npm run seed`
- [ ] 404 errors → Checked `VITE_API_URL` in frontend
- [ ] Build failed → Ran `npm install` locally and fixed errors
- [ ] Other: `________________________________`

---

## 🎉 Completion

### Final Verification
- [ ] All sections above are checked ✅
- [ ] Application is fully functional
- [ ] Shared URL with team/users
- [ ] Documented login credentials
- [ ] Saved this checklist for future reference

**Deployment Date:** `____________________`

**Time Taken:** `____________________`

**Deployed By:** `____________________`

---

## 📚 Reference Documents

Quick links to guides:
- ⚡ **Quick Deploy:** [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)
- 📖 **Detailed Guide:** [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md)
- 🗄️ **MongoDB Setup:** [backend/MONGODB_ATLAS_SETUP.md](backend/MONGODB_ATLAS_SETUP.md)
- 📘 **Main Docs:** [README.md](README.md)

---

## 🎊 Success!

**Congratulations!** Your LICORD application is now live on Vercel!

Share your application:
```
Check out LICORD at: https://YOUR_FRONTEND_URL.vercel.app
```

**Next Steps:**
1. Monitor application performance
2. Gather user feedback
3. Plan future features
4. Keep dependencies updated

---

**📅 Maintenance Reminders:**

- [ ] Update dependencies monthly: `npm update`
- [ ] Check MongoDB Atlas usage
- [ ] Review Vercel analytics
- [ ] Rotate JWT_SECRET quarterly
- [ ] Backup database regularly
- [ ] Review security settings

---

**Made with ❤️ for LICORD**

*Deployment Checklist v1.0*

