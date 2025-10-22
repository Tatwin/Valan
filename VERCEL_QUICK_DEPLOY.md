# ⚡ Vercel Quick Deploy - LICORD

Super fast deployment guide. For detailed instructions, see [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md).

---

## 🚀 Deploy in 15 Minutes

### Prerequisites (5 min)
- [ ] MongoDB Atlas setup complete → [Guide](backend/MONGODB_ATLAS_SETUP.md)
- [ ] Code pushed to GitHub
- [ ] Vercel account (sign up at https://vercel.com)

---

## 📦 Part 1: Deploy Backend (5 min)

### 1. Import Project
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. **Root Directory:** `backend` ← Click Edit and select this
4. **Framework:** Other
5. Don't click Deploy yet!

### 2. Add Environment Variables
Click "Environment Variables" and add these **6 variables**:

```env
MONGODB_URI = mongodb+srv://YOUR_USER:YOUR_PASS@YOUR_CLUSTER.mongodb.net/licord?retryWrites=true&w=majority

JWT_SECRET = your_super_secret_key_minimum_32_characters

JWT_EXPIRE = 7d

NODE_ENV = production

PORT = 5000

FRONTEND_URL = https://PLACEHOLDER.vercel.app
```

**Replace:**
- `YOUR_USER`, `YOUR_PASS`, `YOUR_CLUSTER` with your MongoDB Atlas credentials
- `PLACEHOLDER` - you'll update this later

### 3. Deploy
- Click "Deploy"
- Wait 1-3 minutes
- **Copy your backend URL** (e.g., `https://licord-backend-xyz.vercel.app`)

### 4. Test Backend

**Visit the root URL:**
```
https://YOUR_BACKEND_URL.vercel.app/
```

Should see API documentation with endpoints list.

**Visit the health endpoint:**
```
https://YOUR_BACKEND_URL.vercel.app/api/health
```

Should see: `{"success": true, "message": "LICORD API is running"}`

✅ **Backend deployed!**

> **Note:** If you see JSON with API endpoints, your backend is working! The backend is an API server, not a website.

---

## 🎨 Part 2: Deploy Frontend (5 min)

### 1. Import Project Again
1. Go to https://vercel.com/new
2. Import the **same** GitHub repository
3. **Root Directory:** `frontend` ← Click Edit and select this
4. **Framework:** Vite (auto-detected)
5. Don't click Deploy yet!

### 2. Add Environment Variable
Click "Environment Variables" and add **1 variable**:

```env
VITE_API_URL = https://YOUR_BACKEND_URL.vercel.app/api
```

**Replace** `YOUR_BACKEND_URL` with the URL from Part 1, Step 3.

**Example:**
```env
VITE_API_URL = https://licord-backend-xyz.vercel.app/api
```

### 3. Deploy
- Click "Deploy"
- Wait 1-3 minutes
- **Copy your frontend URL** (e.g., `https://licord-frontend-abc.vercel.app`)

✅ **Frontend deployed!**

---

## 🔄 Part 3: Update Backend CORS (2 min)

### 1. Update FRONTEND_URL
1. Go to Vercel → Your backend project
2. Settings → Environment Variables
3. Find `FRONTEND_URL`
4. Click Edit
5. Change to your actual frontend URL: `https://YOUR_FRONTEND_URL.vercel.app`
6. Click Save

### 2. Redeploy Backend
1. Go to "Deployments" tab
2. Click "..." on latest deployment
3. Click "Redeploy"
4. Click "Redeploy" again to confirm

✅ **Configuration complete!**

---

## 🎯 Part 4: Seed Database (3 min)

From your local machine:

```bash
cd backend

# Create .env with your production MongoDB URI (just for seeding)
echo "MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASS@YOUR_CLUSTER.mongodb.net/licord?retryWrites=true&w=majority" > .env

# Seed the database
npm run seed

# Delete the .env file
rm .env  # or 'del .env' on Windows
```

✅ **Database seeded!**

---

## ✅ Test Your App

### 1. Open Your Frontend
Visit: `https://YOUR_FRONTEND_URL.vercel.app`

### 2. Login with Default Credentials

**Admin:**
```
Email: licet@licord.com
Password: licet123
```

**Teacher:**
```
Email: valan@licord.com
Password: valan123
```

**Student:**
```
Email: sarath@student.licord.com
Password: sarath123
```

### 3. Quick Test Checklist
- [ ] Login works
- [ ] Dashboard loads
- [ ] Can navigate between pages
- [ ] Data displays correctly
- [ ] No console errors

---

## 🎉 Success!

Your LICORD app is now live on Vercel! 🚀

**Your URLs:**
- **Frontend:** `https://YOUR_FRONTEND_URL.vercel.app`
- **Backend:** `https://YOUR_BACKEND_URL.vercel.app`
- **API Health:** `https://YOUR_BACKEND_URL.vercel.app/api/health`

---

## 🆘 Quick Troubleshooting

### Backend shows "Cannot GET /" or JSON?
✅ **This is normal!** Your backend is working correctly.
- Visit `/api/health` endpoint instead
- The root URL now shows API documentation (JSON)
- See [backend/VERCEL_TROUBLESHOOTING.md](backend/VERCEL_TROUBLESHOOTING.md) for details

### Can't login?
1. Check browser console for errors
2. Verify `VITE_API_URL` is set correctly in frontend
3. Make sure you seeded the database

### CORS errors?
1. Verify `FRONTEND_URL` in backend matches your frontend URL exactly
2. Redeploy backend after changing environment variables
3. No trailing slash in URL

### Database connection fails?
1. MongoDB Atlas → Network Access → Add `0.0.0.0/0`
2. Check `MONGODB_URI` is correct (no typos)
3. Verify cluster is active in MongoDB Atlas
4. URL-encode special characters in password

### "Application Error"?
1. Check Runtime Logs in Vercel backend project
2. Verify all 6 environment variables are set
3. Check MongoDB Atlas connection
4. Redeploy after adding variables

### 📖 Detailed Troubleshooting
See **[backend/VERCEL_TROUBLESHOOTING.md](backend/VERCEL_TROUBLESHOOTING.md)** for comprehensive solutions to all common issues.

---

## 📚 Need More Help?

**Detailed guides:**
- [Full Vercel Deployment Guide](VERCEL_DEPLOYMENT_GUIDE.md) - Complete instructions
- [MongoDB Atlas Setup](backend/MONGODB_ATLAS_SETUP.md) - Database configuration
- [Backend Quick Start](backend/QUICK_START.md) - Local development

**Vercel Resources:**
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Support](https://vercel.com/support)

---

## 📝 Quick Reference

### Backend Environment Variables (6 total)
| Variable | Example |
|----------|---------|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster.net/licord?...` |
| `JWT_SECRET` | `your_secret_key_min_32_chars` |
| `JWT_EXPIRE` | `7d` |
| `NODE_ENV` | `production` |
| `PORT` | `5000` |
| `FRONTEND_URL` | `https://your-frontend.vercel.app` |

### Frontend Environment Variables (1 total)
| Variable | Example |
|----------|---------|
| `VITE_API_URL` | `https://your-backend.vercel.app/api` |

---

## 🔄 Update Your App

```bash
# Make changes locally
git add .
git commit -m "Update message"
git push origin main

# Vercel auto-deploys! ✨
```

---

**🎊 You're all set! Enjoy your live application!**

