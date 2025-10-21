# 🚀 LICORD Setup Guide

Follow these steps to get LICORD running with your custom users.

## Step 1: Create Backend .env File

Create a file named `.env` in the `backend` folder:

**Windows (PowerShell):**
```powershell
cd backend
@"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/licord
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long_change_this
NODE_ENV=development
"@ | Out-File -FilePath .env -Encoding UTF8
```

**Or manually create** `backend/.env` with this content:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/licord
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long_change_this
NODE_ENV=development
```

## Step 2: Create Frontend .env File

Create a file named `.env` in the `frontend` folder:

**Windows (PowerShell):**
```powershell
cd frontend
@"
VITE_API_URL=http://localhost:5000/api
"@ | Out-File -FilePath .env -Encoding UTF8
```

**Or manually create** `frontend/.env` with:
```env
VITE_API_URL=http://localhost:5000/api
```

## Step 3: Install MongoDB

### Option A: Install MongoDB Locally
1. Download from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install and start MongoDB service
3. **Start MongoDB:**
   ```powershell
   net start MongoDB
   ```

### Option B: Use MongoDB Atlas (Cloud - Free)
1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in `backend/.env` with your Atlas connection string

## Step 4: Install Dependencies

**Backend:**
```powershell
cd backend
npm install
```

**Frontend:**
```powershell
cd frontend
npm install
```

## Step 5: Seed Database with Custom Users

```powershell
cd backend
npm run seed
```

This will create:
- **Admin:** Licet (licet@licord.com / licet123)
- **Staff (Teacher):** Valan (valan@licord.com / valan123)
- **Student:** Sarath (sarath@student.licord.com / sarath123)

## Step 6: Start the Application

**Terminal 1 - Start Backend:**
```powershell
cd backend
npm run dev
```
✅ Backend runs at: http://localhost:5000

**Terminal 2 - Start Frontend:**
```powershell
cd frontend
npm run dev
```
✅ Frontend runs at: http://localhost:3000

## Step 7: Login to LICORD

Open http://localhost:3000 in your browser

### Quick Login Options:
1. **Click "Licet"** button → Auto-fills admin credentials
2. **Click "Valan"** button → Auto-fills teacher credentials  
3. **Click "Sarath"** button → Auto-fills student credentials
4. Click **Login** button

### Manual Login:
- **Admin:** licet@licord.com / licet123
- **Teacher:** valan@licord.com / valan123
- **Student:** sarath@student.licord.com / sarath123

### Register New User:
1. Click **"Don't have an account? Register"**
2. Fill in your details
3. Select role (Student/Teacher/Admin)
4. Click **Register**
5. Login with your new credentials

## 🎯 What to Try

### As Admin (Licet):
- Dashboard → View system analytics
- Teachers → Add/Edit/Delete teachers
- Students → Add/Edit/Delete students
- Classes → Create and manage classes
- Reports → Generate attendance reports

### As Teacher (Valan):
- Dashboard → View your classes
- Mark Attendance → Select class and mark students
- QR Attendance → Generate QR code for students to scan
- History → View past attendance records

### As Student (Sarath):
- Dashboard → View your attendance stats
- My Attendance → See detailed records
- Calendar → Interactive calendar view
- Scan QR → Scan teacher's QR code to mark attendance

## 🐛 Troubleshooting

### Backend Crashes:
```powershell
# Check if .env file exists
cd backend
Get-Content .env

# If missing, create it (see Step 1)
```

### MongoDB Connection Error:
```powershell
# Check if MongoDB is running
net start MongoDB

# Or use MongoDB Atlas (see Step 3, Option B)
```

### Port Already in Use:
```powershell
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Module Not Found:
```powershell
# Reinstall dependencies
cd backend
rm -r node_modules
npm install

cd ../frontend
rm -r node_modules
npm install
```

## 📱 Features to Explore

✅ Dark/Light mode toggle  
✅ QR code attendance marking  
✅ Interactive calendar  
✅ Attendance analytics & charts  
✅ CSV export functionality  
✅ Real-time attendance tracking  
✅ User registration system  

## 🎉 Success!

Your LICORD system is now ready with:
- ✅ Custom users (Licet, Valan, Sarath)
- ✅ Registration system enabled
- ✅ All features working

**Need help?** Check the main README.md for detailed documentation!

