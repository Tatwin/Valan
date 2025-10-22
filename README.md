# LICORD - Student Attendance Tracking System

![LICORD](https://img.shields.io/badge/LICORD-Attendance%20System-blue)
![MERN](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

A comprehensive **Student Attendance Tracking System** built with the MERN stack, featuring role-based dashboards for Admins, Teachers, and Students. The system includes JWT authentication, QR-based attendance, visual analytics, and a modern dark/light theme UI.

## ✨ Features

### 🔐 Authentication & Authorization
- **JWT-based secure authentication**
- **Role-based access control** (Admin, Teacher, Student)
- Password encryption with bcrypt
- Session management and protected routes

### 👨‍💼 Admin Dashboard
- **User Management:** Create, update, and delete teachers and students
- **Class Management:** Manage classes, assign teachers, and enroll students
- **Reports & Analytics:** 
  - View attendance reports by class and date range
  - Export reports to CSV
  - Visual charts for attendance trends
  - Department-wise student distribution

### 👨‍🏫 Teacher Dashboard
- **Mark Attendance:** Easy-to-use interface for marking daily attendance
- **QR Code Attendance:** Generate time-limited QR codes for quick attendance
- **Attendance History:** View past attendance records with filtering
- **Class Summary:** Get detailed analytics for each class
- **Session Notes:** Add notes for each attendance session

### 👨‍🎓 Student Dashboard
- **Personal Attendance:** View detailed attendance records
- **Analytics:** Visual charts showing attendance distribution
- **Calendar View:** Interactive calendar showing attendance by date
- **QR Scanner:** Scan QR codes to mark attendance via mobile
- **Export Data:** Download attendance records as CSV
- **Performance Insights:** Real-time attendance percentage tracking

### 🎨 UI/UX Features
- **Modern Grey Theme** with subtle gradients
- **Dark/Light Mode** toggle
- **Responsive Design** - works on all devices
- **Animated Transitions** using Framer Motion
- **Visual Analytics** with Recharts
- **Soft Shadows** and clean Material Design
- **Interactive Calendar** for attendance visualization

### 🔧 Technical Features
- **RESTful API** architecture
- **MongoDB** with Mongoose ODM
- **Express.js** backend with middleware
- **React.js** with hooks and context
- **Tailwind CSS** for styling
- **QR Code** generation and scanning
- **Data Export** to CSV
- **Date handling** with date-fns

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- **MongoDB Atlas account** (free tier available)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/licord.git
cd licord
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

4. **Configure MongoDB Atlas**

Follow the detailed guide in `backend/MONGODB_ATLAS_SETUP.md` to:
- Create a MongoDB Atlas account
- Set up a free cluster
- Get your connection string

Then create a `.env` file in the `backend` folder:
```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/licord?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

**📖 See `backend/MONGODB_ATLAS_SETUP.md` for step-by-step MongoDB Atlas setup instructions**

Create a `.env` file in the `frontend` folder:
```env
VITE_API_URL=http://localhost:5000/api
```

5. **Seed the Database** (Optional - adds demo data)
```bash
cd backend
npm run seed
```

6. **Start the Application**

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

7. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## 👥 Default Login Credentials

After seeding the database:

### Admin
- Email: `admin@licord.com`
- Password: `admin123`

### Teacher
- Email: `sarah.johnson@licord.com`
- Password: `teacher123`

### Student
- Email: `john.doe@student.licord.com`
- Password: `student123`

## 📁 Project Structure

```
licord/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── userController.js     # User CRUD operations
│   │   ├── classController.js    # Class management
│   │   └── attendanceController.js # Attendance operations
│   ├── middleware/
│   │   └── auth.js               # JWT verification & authorization
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Class.js              # Class schema
│   │   └── Attendance.js         # Attendance schema
│   ├── routes/
│   │   ├── auth.js               # Auth routes
│   │   ├── users.js              # User routes
│   │   ├── classes.js            # Class routes
│   │   └── attendance.js         # Attendance routes
│   ├── scripts/
│   │   └── seed.js               # Database seeding script
│   ├── .env                      # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js                 # Express server entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── admin/            # Admin dashboard components
    │   │   ├── teacher/          # Teacher dashboard components
    │   │   ├── student/          # Student dashboard components
    │   │   ├── Button.jsx
    │   │   ├── Card.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── Modal.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── StatCard.jsx
    │   │   └── Table.jsx
    │   ├── contexts/
    │   │   ├── AuthContext.jsx   # Authentication context
    │   │   └── ThemeContext.jsx  # Theme management
    │   ├── pages/
    │   │   ├── AdminDashboard.jsx
    │   │   ├── Login.jsx
    │   │   ├── StudentDashboard.jsx
    │   │   └── TeacherDashboard.jsx
    │   ├── services/
    │   │   ├── api.js            # Axios configuration
    │   │   ├── attendanceService.js
    │   │   ├── classService.js
    │   │   └── userService.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **QRCode** - QR code generation
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Framer Motion** - Animations
- **react-calendar** - Calendar component
- **react-qr-code** - QR code display
- **html5-qrcode** - QR code scanning
- **date-fns** - Date utilities
- **react-hot-toast** - Notifications

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users (Admin/Teacher)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)
- `GET /api/users/teachers` - Get all teachers (Admin)
- `GET /api/users/students/class/:classId` - Get students by class

### Classes
- `GET /api/classes` - Get all classes
- `POST /api/classes` - Create class (Admin)
- `GET /api/classes/:id` - Get class by ID
- `PUT /api/classes/:id` - Update class (Admin)
- `DELETE /api/classes/:id` - Delete class (Admin)
- `POST /api/classes/:id/students` - Add students to class (Admin)

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance` - Mark attendance (Teacher)
- `GET /api/attendance/:id` - Get attendance by ID
- `GET /api/attendance/student/:studentId/summary` - Get student summary
- `GET /api/attendance/class/:classId/summary` - Get class summary
- `POST /api/attendance/qr/generate` - Generate QR code (Teacher)
- `POST /api/attendance/qr/scan` - Scan QR code (Student)

## 🎯 Use Cases

1. **School Administration**
   - Manage all students, teachers, and classes from a central dashboard
   - Generate comprehensive attendance reports
   - Monitor overall attendance trends

2. **Teachers**
   - Quick attendance marking for daily classes
   - Generate QR codes for contactless attendance
   - Track student attendance patterns
   - Export class-wise reports

3. **Students**
   - View personal attendance history
   - Track attendance percentage
   - Scan QR codes for quick check-in
   - Download attendance records

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- XSS protection
- CORS configuration
- Input validation
- Secure QR code expiration (15 minutes)

## 🌐 Deployment

### 🚀 Deploy to Vercel (Recommended)

**⚡ Quick Deploy (15 minutes):** See [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)

**📖 Detailed Guide:** See [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md)

**Quick Overview:**
1. Deploy backend to Vercel (set 6 environment variables)
2. Deploy frontend to Vercel (set 1 environment variable)
3. Update CORS configuration
4. Seed database from local machine

Both frontend and backend deploy to Vercel with automatic HTTPS, global CDN, and free hosting!

### Alternative: Backend on Render, Frontend on Vercel/Netlify

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete instructions on deploying to:
- **Backend:** Render or Heroku
- **Frontend:** Vercel or Netlify
- **Database:** MongoDB Atlas (required)

### MongoDB Atlas Setup

**Complete setup guide available at: `backend/MONGODB_ATLAS_SETUP.md`**

Quick steps:
1. Create a free MongoDB Atlas account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new M0 (free) cluster
3. Create a database user with read/write permissions
4. Whitelist your IP address (0.0.0.0/0 for development)
5. Get your connection string
6. Update `MONGODB_URI` in backend `.env` file

📖 **For detailed instructions, see: `backend/MONGODB_ATLAS_SETUP.md`**

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px and above)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🎨 Customization

### Change Theme Colors
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Add New Features
1. Create new routes in backend
2. Add corresponding services in frontend
3. Create UI components
4. Update dashboards

## 🐛 Known Issues

- QR scanner requires HTTPS in production
- Calendar may need refresh after marking attendance
- Large CSV exports might take time

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- React community for excellent documentation
- MongoDB for powerful database solutions
- Tailwind CSS for amazing styling framework
- All open-source contributors

## 📞 Support

For support, email support@licord.com or open an issue in the GitHub repository.

---

**Made with ❤️ for educational institutions**

⭐ Star this repo if you find it helpful!

