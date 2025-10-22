# Quick Start Guide - Backend Setup

Get your LICORD backend running with MongoDB Atlas in under 10 minutes!

## 🚀 Express Setup (5-10 minutes)

### Step 1: Get MongoDB Atlas Connection String (3 minutes)

1. **Create Free Account**
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Sign up (free - no credit card required)

2. **Create Free Cluster**
   - Click "Build a Database"
   - Select **FREE** (M0) tier
   - Click "Create"

3. **Create User**
   - Username: `licordadmin`
   - Click "Autogenerate Secure Password"
   - **COPY THE PASSWORD!** You'll need it soon
   - Click "Create User"

4. **Allow Network Access**
   - Click "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere"
   - Click "Confirm"

5. **Get Connection String**
   - Go back to "Database"
   - Click "Connect"
   - Choose "Connect your application"
   - **Copy the connection string**

### Step 2: Configure Backend (2 minutes)

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   
   Create a new file named `.env` in the `backend` folder with this content:
   
   ```env
   MONGODB_URI=mongodb+srv://licordadmin:YOUR_PASSWORD_HERE@cluster0.xxxxx.mongodb.net/licord?retryWrites=true&w=majority
   JWT_SECRET=my_super_secret_jwt_key_12345
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

   **Replace:**
   - `YOUR_PASSWORD_HERE` with the password you copied
   - `cluster0.xxxxx.mongodb.net` with your actual cluster URL (from the connection string)

   **Example:**
   ```env
   MONGODB_URI=mongodb+srv://licordadmin:MyP@ssw0rd123@cluster0.abc123.mongodb.net/licord?retryWrites=true&w=majority
   ```

   ⚠️ **If your password has special characters like `@`, `#`, `/`, etc., you need to URL-encode them:**
   - `@` → `%40`
   - `#` → `%23`
   - `/` → `%2F`
   
   Example: `P@ss#123` becomes `P%40ss%23123`

### Step 3: Run Backend (1 minute)

1. **Seed the database with sample data:**
   ```bash
   npm run seed
   ```

   You should see:
   ```
   MongoDB Atlas Connected: cluster0.xxxxx.mongodb.net
   Database: licord
   ✓ Database seeded successfully!
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

   You should see:
   ```
   MongoDB Atlas Connected: cluster0.xxxxx.mongodb.net
   Database: licord
   Server running in development mode on port 5000
   ```

3. **Test it works:**
   
   Open your browser and visit:
   - http://localhost:5000/api/health
   
   You should see:
   ```json
   {
     "success": true,
     "message": "LICORD API is running",
     "timestamp": "2024-01-15T10:30:00.000Z"
   }
   ```

## ✅ You're Done!

Your backend is now running with MongoDB Atlas! 🎉

### Default Login Credentials

After seeding, you can use these accounts:

**Admin:**
- Email: `admin@licord.com`
- Password: `admin123`

**Teacher:**
- Email: `sarah.johnson@licord.com`
- Password: `teacher123`

**Student:**
- Email: `john.doe@student.licord.com`
- Password: `student123`

## 🔧 Next Steps

1. **Set up the frontend:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

2. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000/api

## 🆘 Troubleshooting

### "MongoServerError: bad auth"
- Your password is incorrect
- Check for typos
- URL-encode special characters in your password

### "MongoNetworkError: connection timeout"
- Your IP is not whitelisted
- Go to MongoDB Atlas → Network Access
- Add your current IP or use 0.0.0.0/0 for all IPs

### "JWT_SECRET is required"
- Your `.env` file is missing or not loaded
- Make sure `.env` is in the `backend` folder
- Restart the server after creating `.env`

### Port 5000 already in use
- Another application is using port 5000
- Change the PORT in `.env` to 5001 or another number
- Update `VITE_API_URL` in frontend `.env` accordingly

## 📚 Additional Resources

- **Detailed MongoDB Atlas Setup:** See `MONGODB_ATLAS_SETUP.md`
- **Environment Variables:** See `ENV_TEMPLATE.txt`
- **Full Documentation:** See `../README.md`
- **Deployment Guide:** See `../DEPLOYMENT.md`

## 💡 Pro Tips

1. **Generate a secure JWT_SECRET:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

2. **Monitor your database:**
   - Go to MongoDB Atlas Dashboard
   - Click "Metrics" to see database activity

3. **View database contents:**
   - Go to MongoDB Atlas
   - Click "Browse Collections"
   - See all your data

4. **Reset database:**
   ```bash
   npm run seed
   ```
   This will clear and repopulate the database with fresh data.

---

**Need Help?** Check the troubleshooting section above or see the detailed setup guide in `MONGODB_ATLAS_SETUP.md`

