# Deployment Guide for LICORD

This guide will help you deploy the LICORD Student Attendance Tracking System to production.

## Prerequisites

- MongoDB Atlas account (for database)
- Vercel account (for frontend deployment)
- Render/Heroku account (for backend deployment)

## Step 1: MongoDB Atlas Setup

**📖 For detailed step-by-step instructions, see: `backend/MONGODB_ATLAS_SETUP.md`**

Quick overview:

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account

2. **Create a Cluster**
   - Click "Build a Database"
   - Choose the free tier (M0 Sandbox)
   - Select a cloud provider and region closest to your users
   - Click "Create Cluster"

3. **Create Database User**
   - Go to "Database Access" under Security
   - Click "Add New Database User"
   - Create username and password (save the password!)
   - Grant "Read and write to any database" permission

4. **Configure Network Access**
   - Go to "Network Access" under Security
   - Click "Add IP Address"
   - For development: "Allow Access from Anywhere" (0.0.0.0/0)
   - For production: Add specific server IP addresses

5. **Get Connection String**
   - Go to "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Select "Node.js" driver
   - Copy the connection string
   - Format: `mongodb+srv://<username>:<password>@cluster.mongodb.net/licord?retryWrites=true&w=majority`

**⚠️ Important:** Replace `<username>` and `<password>` with your actual credentials. Special characters in passwords should be URL-encoded.

## Step 2: Backend Deployment (Render)

1. **Create Render Account**
   - Go to [Render](https://render.com)
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `backend` directory as the root

3. **Configure Service**
   - **Name:** licord-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

4. **Add Environment Variables**
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key_min_32_chars
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy the service URL (e.g., `https://licord-backend.onrender.com`)

## Step 3: Backend Deployment (Alternative - Heroku)

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create licord-backend
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_connection_string
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

## Step 4: Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to [Vercel](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select the `frontend` directory as the root

3. **Configure Project**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

4. **Add Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your app will be live at `https://your-app.vercel.app`

## Step 5: Frontend Deployment (Alternative - Netlify)

1. **Create Netlify Account**
   - Go to [Netlify](https://www.netlify.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select your repository

3. **Configure Build Settings**
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`

4. **Add Environment Variables**
   - Go to Site settings → Environment variables
   - Add `VITE_API_URL` with your backend URL

5. **Deploy**
   - Click "Deploy site"
   - Your site will be live in a few minutes

## Step 6: Seed Production Database (Optional)

1. **Update MongoDB URI in seed script**
   - Edit `backend/scripts/seed.js` if needed

2. **Run seed script**
   ```bash
   cd backend
   node scripts/seed.js
   ```

## Step 7: Post-Deployment Configuration

### Update CORS Settings
Edit `backend/server.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app', 'https://your-custom-domain.com'],
  credentials: true
}));
```

### Set up Custom Domain (Optional)

**For Vercel:**
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed

**For Render:**
1. Go to your service settings
2. Click "Custom Domains"
3. Add your domain
4. Update DNS records

## Step 8: Enable HTTPS for QR Scanner

The QR scanner requires HTTPS to access the camera. Both Vercel and Render provide HTTPS by default.

For custom domains, ensure SSL certificates are configured.

## Environment Variables Summary

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/licord?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
NODE_ENV=production
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

## Testing Deployment

1. **Test Backend**
   ```bash
   curl https://your-backend-url.onrender.com/api/health
   ```

2. **Test Frontend**
   - Visit your frontend URL
   - Try logging in with demo credentials
   - Test all features

3. **Test Full Flow**
   - Login as admin, create users
   - Login as teacher, mark attendance
   - Login as student, view attendance

## Monitoring & Logs

### Render
- View logs in Render dashboard
- Set up log drains if needed

### Vercel
- View build logs in Vercel dashboard
- Set up integrations for monitoring

### MongoDB Atlas
- Monitor database performance
- Set up alerts for issues

## Troubleshooting

### Backend not connecting to MongoDB
- Check MongoDB Atlas whitelist
- Verify connection string
- Check environment variables

### Frontend can't reach backend
- Verify VITE_API_URL is correct
- Check CORS settings
- Ensure backend is running

### QR Scanner not working
- Ensure site is using HTTPS
- Check camera permissions
- Test on different devices

## Security Checklist

- [ ] Changed all default passwords
- [ ] Set strong JWT_SECRET (min 32 characters)
- [ ] Configured CORS properly
- [ ] Set up MongoDB IP whitelist
- [ ] Enabled HTTPS
- [ ] Added rate limiting (optional)
- [ ] Set up error logging
- [ ] Regular database backups

## Performance Optimization

1. **Frontend**
   - Enable compression in Vercel
   - Use CDN for static assets
   - Lazy load components

2. **Backend**
   - Enable MongoDB indexes
   - Use caching for frequent queries
   - Optimize API responses

3. **Database**
   - Create indexes on frequently queried fields
   - Monitor slow queries
   - Regular maintenance

## Backup Strategy

1. **MongoDB Atlas**
   - Enable automated backups
   - Test restore procedures
   - Set retention policies

2. **Code**
   - Regular GitHub commits
   - Tag releases
   - Maintain changelog

## Updates & Maintenance

1. **Regular Updates**
   ```bash
   npm update
   npm audit fix
   ```

2. **Monitor Dependencies**
   - Check for security vulnerabilities
   - Update packages regularly

3. **Database Maintenance**
   - Monitor storage usage
   - Optimize indexes
   - Clean old data

## Support & Resources

- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

**Congratulations! 🎉 Your LICORD application is now live!**

