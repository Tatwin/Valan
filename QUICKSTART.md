# 🚀 LICORD Quick Start Guide

Get LICORD up and running in 5 minutes!

## Prerequisites Check

Make sure you have these installed:
- ✅ Node.js (v14+): `node --version`
- ✅ MongoDB: `mongod --version`
- ✅ npm or yarn: `npm --version`

## Installation Steps

### 1️⃣ Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2️⃣ Setup Environment

**Backend** - Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/licord
JWT_SECRET=your_secret_key_minimum_32_characters_long
NODE_ENV=development
```

**Frontend** - Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3️⃣ Seed Database (Optional)

```bash
cd backend
npm run seed
```

This creates demo data with login credentials:
- **Admin:** admin@licord.com / admin123
- **Teacher:** sarah.johnson@licord.com / teacher123
- **Student:** john.doe@student.licord.com / student123

### 4️⃣ Start Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend running at: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend running at: http://localhost:3000

### 5️⃣ Access the Application

Open your browser and go to: **http://localhost:3000**

Use the demo credentials to login!

## 🎯 What to Try First

### As Admin 👨‍💼
1. Login with admin credentials
2. Go to "Teachers" → Click "Add Teacher"
3. Go to "Students" → Click "Add Student"
4. Go to "Classes" → Click "Add Class"
5. Go to "Reports" → Generate attendance report

### As Teacher 👨‍🏫
1. Login with teacher credentials
2. Go to "Mark Attendance" → Select class & date
3. Mark student attendance (Present/Absent/Late/Excused)
4. Click "Save Attendance"
5. Try "QR Attendance" for contactless marking

### As Student 👨‍🎓
1. Login with student credentials
2. View your attendance dashboard
3. Check "My Attendance" for detailed records
4. Explore "Calendar" for date-wise view
5. Try "Scan QR" to mark attendance via QR code

## 🎨 Features Highlight

✨ **Dark/Light Mode** - Toggle in navbar  
📊 **Visual Analytics** - Charts and graphs  
📅 **Calendar View** - Interactive attendance calendar  
📱 **QR Attendance** - Contactless attendance marking  
📥 **Export Data** - Download reports as CSV  
🔐 **Secure Auth** - JWT-based authentication  

## 🛠️ Common Issues

### MongoDB Connection Error
```bash
# Start MongoDB
mongod --dbpath=/path/to/your/data
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute

## 🆘 Need Help?

- 📖 [Full Documentation](README.md)
- 🐛 [Report Issues](https://github.com/yourusername/licord/issues)
- 💬 [Discussions](https://github.com/yourusername/licord/discussions)

## 🎓 Learning Resources

- [MongoDB Tutorial](https://docs.mongodb.com/manual/tutorial/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**Happy Coding! 🚀**

Made with ❤️ for educational institutions

