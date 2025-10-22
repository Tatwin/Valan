# 🔧 Vercel Backend Troubleshooting Guide

Common issues when deploying LICORD backend to Vercel and how to fix them.

---

## ❌ Issue: "Cannot GET /"

### Symptoms
When you visit your backend URL (e.g., `https://your-backend.vercel.app`), you see:
```
Cannot GET /
```

### ✅ Solution

**This is actually normal!** Your backend API is working correctly.

**Why it happens:**
- Your backend is an API server, not a website
- It only responds to API endpoints like `/api/health`, `/api/auth`, etc.
- The root URL (`/`) now shows API documentation

**To verify your backend is working:**

1. **Visit the root URL:**
   ```
   https://your-backend-url.vercel.app/
   ```
   
   You should see:
   ```json
   {
     "success": true,
     "message": "Welcome to LICORD API",
     "version": "1.0.0",
     "endpoints": {
       "health": "/api/health",
       "auth": "/api/auth",
       ...
     }
   }
   ```

2. **Visit the health endpoint:**
   ```
   https://your-backend-url.vercel.app/api/health
   ```
   
   You should see:
   ```json
   {
     "success": true,
     "message": "LICORD API is running",
     "timestamp": "2024-...",
     "environment": "production",
     "database": "Connected"
   }
   ```

**If you still see "Cannot GET /":**
- Clear browser cache and try again
- Try in an incognito/private window
- Wait 1-2 minutes for deployment to propagate
- Check Vercel deployment logs for errors

---

## ❌ Issue: "Application Error"

### Symptoms
```
Application Error
The application failed to respond
```

### ✅ Solutions

#### 1. Check Environment Variables
All 6 required variables must be set:

```
MONGODB_URI
JWT_SECRET
JWT_EXPIRE
NODE_ENV
PORT
FRONTEND_URL
```

**How to check:**
1. Go to Vercel → Your backend project
2. Settings → Environment Variables
3. Verify all 6 are present
4. Click "Redeploy" after adding missing ones

#### 2. Check MongoDB Connection

**Verify connection string:**
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE?retryWrites=true&w=majority
```

**Common issues:**
- Wrong username or password
- Special characters in password not URL-encoded
- Cluster URL is incorrect
- Database name is missing

**Fix:**
1. Go to MongoDB Atlas
2. Database → Connect → Drivers
3. Copy fresh connection string
4. Update `MONGODB_URI` in Vercel
5. Redeploy

#### 3. Check Network Access

**MongoDB Atlas must allow Vercel's IP:**
1. Go to MongoDB Atlas
2. Network Access → Add IP Address
3. Add `0.0.0.0/0` (allows from anywhere)
4. Wait 1-2 minutes
5. Try accessing backend again

#### 4. Check Deployment Logs

**View logs:**
1. Vercel → Your backend project
2. Deployments → Latest deployment
3. Click "View Function Logs" or "Runtime Logs"
4. Look for error messages

**Common errors in logs:**
- `MongoServerError: bad auth` → Wrong credentials
- `MongoNetworkError` → Network access issue
- `JWT_SECRET is not defined` → Missing environment variable

---

## ❌ Issue: CORS Errors

### Symptoms
Frontend console shows:
```
Access to fetch at '...' from origin '...' has been blocked by CORS policy
```

### ✅ Solutions

#### 1. Check FRONTEND_URL
```
FRONTEND_URL=https://your-exact-frontend-url.vercel.app
```

**Important:**
- Must match EXACTLY (including `https://`)
- No trailing slash `/`
- Must be your actual frontend URL

#### 2. Update and Redeploy
1. Vercel → Backend project
2. Settings → Environment Variables
3. Edit `FRONTEND_URL`
4. Save
5. **Important:** Redeploy the backend!
   - Go to Deployments
   - Click "..." on latest
   - Click "Redeploy"

#### 3. Multiple Origins (Advanced)
If you need to allow multiple domains (e.g., dev + prod):

Edit `backend/server.js`:
```javascript
// Enable CORS with multiple origins
const corsOptions = {
  origin: [
    process.env.FRONTEND_URL,
    'http://localhost:5173',  // Local development
    'https://your-custom-domain.com'  // Custom domain
  ],
  credentials: true
};
app.use(cors(corsOptions));
```

---

## ❌ Issue: Database Connection Fails

### Symptoms
- "MongoServerError: bad auth"
- "MongoNetworkError: connection timeout"
- "Database connection failed"

### ✅ Solutions

#### Check 1: Connection String Format
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER/DATABASE?retryWrites=true&w=majority
```

**Verify:**
- ✅ Starts with `mongodb+srv://`
- ✅ Username is correct
- ✅ Password is correct (URL-encoded if special chars)
- ✅ Cluster URL is correct
- ✅ Database name is present (usually `licord`)
- ✅ Query parameters are present

#### Check 2: URL-Encode Password
If password has special characters:

| Character | Encoded |
|-----------|---------|
| `@` | `%40` |
| `:` | `%3A` |
| `/` | `%2F` |
| `?` | `%3F` |
| `#` | `%23` |
| `[` | `%5B` |
| `]` | `%5D` |

**Example:**
- Password: `P@ss#123`
- Encoded: `P%40ss%23123`
- Full URI: `mongodb+srv://user:P%40ss%23123@cluster.net/licord?...`

#### Check 3: Network Access
1. MongoDB Atlas → Network Access
2. Should have entry for `0.0.0.0/0` (allow all)
3. Status should be "Active"
4. If not, add it and wait 1-2 minutes

#### Check 4: Cluster Status
1. MongoDB Atlas → Database
2. Cluster should show "Active"
3. If paused, resume it
4. If deleting/creating, wait for completion

---

## ❌ Issue: Environment Variables Not Working

### Symptoms
- Variables show as `undefined` in logs
- Features don't work as expected
- "Cannot read property of undefined"

### ✅ Solutions

#### 1. Verify Variables Are Set
Vercel → Project → Settings → Environment Variables

**Check:**
- All variables are present
- No typos in variable names
- Values are not empty
- No extra spaces

#### 2. Redeploy After Changes
**Critical:** Environment variables only apply to NEW deployments!

After changing environment variables:
1. Go to Deployments
2. Click "..." on latest deployment
3. Click "Redeploy"
4. Or push a new commit to trigger auto-deploy

#### 3. Check Variable Names
**Backend:**
- Variable names are case-sensitive
- Use EXACTLY: `MONGODB_URI`, `JWT_SECRET`, etc.

**Frontend:**
- Must start with `VITE_`
- Example: `VITE_API_URL`

#### 4. Print Variables (Debug)
Add temporary log in `server.js`:
```javascript
console.log('Environment check:', {
  hasMongoURI: !!process.env.MONGODB_URI,
  hasJWTSecret: !!process.env.JWT_SECRET,
  nodeEnv: process.env.NODE_ENV
});
```

Check Vercel logs to see output.

---

## ❌ Issue: 404 on API Endpoints

### Symptoms
```
404 Not Found
Cannot GET /api/users
```

### ✅ Solutions

#### 1. Check Route Files Exist
Verify these files are in your repo:
```
backend/routes/auth.js
backend/routes/users.js
backend/routes/classes.js
backend/routes/attendance.js
```

#### 2. Check File Names Match
In `server.js`, route requires must match exact file names:
```javascript
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
```

#### 3. Check Build Logs
Vercel → Deployment → Build Logs
Look for errors about missing files

#### 4. Verify Deployment Includes All Files
Sometimes `.gitignore` accidentally excludes files:
1. Check `.gitignore` doesn't exclude route files
2. Verify files are committed to Git
3. Push to GitHub
4. Redeploy on Vercel

---

## ❌ Issue: Build Fails

### Symptoms
Deployment fails during build phase

### ✅ Solutions

#### 1. Check Build Logs
Vercel → Deployment → Build Logs

**Common errors:**
- `npm ERR!` → Dependency issues
- `Cannot find module` → Missing dependencies
- `Syntax error` → Code errors

#### 2. Test Build Locally
```bash
cd backend
npm install
npm run build  # If you have a build script
node server.js  # Test server starts
```

#### 3. Check package.json
Ensure all dependencies are listed:
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.3",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "dotenv": "^16.3.1",
    "cors": "^2.8.5",
    ...
  }
}
```

#### 4. Verify Node Version
Create `.nvmrc` or `.node-version` file in backend/:
```
18
```

Or specify in `package.json`:
```json
{
  "engines": {
    "node": ">=14.0.0"
  }
}
```

---

## ❌ Issue: Slow Response Times

### Symptoms
- API requests take 5+ seconds
- Timeout errors
- "Request took too long"

### ✅ Solutions

#### 1. Cold Start (Normal for Free Tier)
Vercel free tier has "cold starts":
- First request after idle: 5-10 seconds
- Subsequent requests: Fast (<100ms)
- This is normal and expected

**Workaround:**
- Upgrade to Vercel Pro (eliminates cold starts)
- Or accept initial delay on free tier

#### 2. Database Connection
Optimize MongoDB connection:
```javascript
// In config/db.js
const conn = await mongoose.connect(process.env.MONGODB_URI, {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
});
```

#### 3. Choose Closest Region
In Vercel project settings:
1. Settings → General
2. Check deployment region
3. Should match MongoDB Atlas cluster region

---

## ✅ Verification Checklist

Use this to verify deployment is correct:

### Backend Deployment
- [ ] Vercel project created
- [ ] Root directory set to `backend`
- [ ] All 6 environment variables added
- [ ] Deployment succeeded (green checkmark)
- [ ] No errors in build logs
- [ ] No errors in runtime logs

### Backend Functionality
- [ ] Root URL shows API documentation
- [ ] `/api/health` returns success JSON
- [ ] No "Application Error"
- [ ] Environment variables loaded (check logs)
- [ ] MongoDB connection successful

### Database
- [ ] MongoDB Atlas cluster is active
- [ ] Network Access allows 0.0.0.0/0
- [ ] Database user exists with correct password
- [ ] Connection string is correct
- [ ] Database seeded with data

### Integration
- [ ] `FRONTEND_URL` matches actual frontend
- [ ] CORS working (no console errors)
- [ ] Frontend can connect to backend
- [ ] Login works
- [ ] API requests succeed

---

## 🆘 Still Having Issues?

### Step 1: Check Vercel Status
Visit: https://www.vercel-status.com/
- Vercel might be experiencing outages

### Step 2: Check MongoDB Atlas Status
Visit: https://status.mongodb.com/
- Atlas might be experiencing issues

### Step 3: Review All Logs
1. **Vercel Build Logs**
   - Vercel → Deployment → Build Logs
   
2. **Vercel Runtime Logs**
   - Vercel → Deployment → Function Logs
   
3. **MongoDB Atlas Logs**
   - Atlas → Database → Metrics
   - Look for connection errors

### Step 4: Test Locally
If it works locally but not on Vercel:
```bash
cd backend

# Use production MongoDB URI
echo "MONGODB_URI=your_production_uri" > .env
echo "JWT_SECRET=your_production_secret" >> .env

npm run dev
```

If it works locally with production credentials, the issue is Vercel-specific.

### Step 5: Redeploy from Scratch
Sometimes a fresh deployment helps:
1. Delete the Vercel project
2. Create new project
3. Import from GitHub again
4. Add all environment variables
5. Deploy

---

## 📞 Getting Help

### Official Resources
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Support](https://www.mongodb.com/cloud/atlas/support)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)

### Community Support
- [Vercel Discord](https://vercel.com/discord)
- [MongoDB Community](https://www.mongodb.com/community/forums/)
- Stack Overflow (tag: vercel, mongodb, express)

### Project Documentation
- [VERCEL_DEPLOYMENT_GUIDE.md](../VERCEL_DEPLOYMENT_GUIDE.md)
- [MONGODB_ATLAS_SETUP.md](MONGODB_ATLAS_SETUP.md)
- [README.md](../README.md)

---

**Most common fix:** Redeploy after changing environment variables! 🔄

Good luck! 🚀

