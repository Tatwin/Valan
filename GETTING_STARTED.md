# 🚀 Getting Started with LICORD

Welcome! This guide will help you get LICORD up and running quickly.

---

## 📖 Choose Your Path

### 🏃 **I want to run it locally** (Development)
👉 **Time:** 10-15 minutes  
📘 **Follow:** [backend/QUICK_START.md](backend/QUICK_START.md)

**Steps:**
1. Set up MongoDB Atlas
2. Create `.env` files
3. Run `npm install` and `npm run seed`
4. Start backend and frontend

---

### ☁️ **I want to deploy to Vercel** (Production)
👉 **Time:** 15-20 minutes  
📘 **Follow:** [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)

**Steps:**
1. Set up MongoDB Atlas
2. Deploy backend to Vercel
3. Deploy frontend to Vercel
4. Seed database

**Need more details?**  
📖 [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md) - Complete guide  
✅ [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - Printable checklist

---

### 🔧 **I want to deploy elsewhere** (Render, Heroku, Netlify)
👉 **Time:** 20-30 minutes  
📘 **Follow:** [DEPLOYMENT.md](DEPLOYMENT.md)

**Platforms covered:**
- Backend: Render or Heroku
- Frontend: Vercel or Netlify
- Database: MongoDB Atlas

---

## 📚 Documentation Map

### Quick References (Start Here!)
| Document | Use Case | Time |
|----------|----------|------|
| [backend/QUICK_START.md](backend/QUICK_START.md) | Local development setup | 10 min |
| [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md) | Deploy to Vercel fast | 15 min |
| [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) | Step-by-step checklist | N/A |

### Detailed Guides (For In-Depth Info)
| Document | What's Inside | When to Read |
|----------|---------------|--------------|
| [README.md](README.md) | Full project overview | Learn about features |
| [backend/MONGODB_ATLAS_SETUP.md](backend/MONGODB_ATLAS_SETUP.md) | Complete MongoDB setup | Setting up database |
| [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md) | Complete Vercel guide | Detailed deployment |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Multi-platform deployment | Alternative platforms |

### Technical References
| Document | What's Inside | When to Read |
|----------|---------------|--------------|
| [backend/ENV_TEMPLATE.txt](backend/ENV_TEMPLATE.txt) | Environment variables | Configuring .env |
| [backend/MONGODB_ATLAS_CHECKLIST.md](backend/MONGODB_ATLAS_CHECKLIST.md) | Database setup checklist | Verifying DB setup |
| [MONGODB_ATLAS_MIGRATION.md](MONGODB_ATLAS_MIGRATION.md) | Migration summary | Understanding changes |
| [FEATURES.md](FEATURES.md) | Feature documentation | Understanding capabilities |

### Development Guides
| Document | What's Inside | When to Read |
|----------|---------------|--------------|
| [SETUP_GUIDE.md](SETUP_GUIDE.md) | Development setup | Local development |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines | Contributing code |
| [UI_DESIGN_GUIDE.md](UI_DESIGN_GUIDE.md) | UI/UX guidelines | Designing features |

---

## 🎯 Recommended Workflow

### For Beginners
```
1. Read README.md (understand what LICORD does)
   ↓
2. Follow backend/QUICK_START.md (run locally)
   ↓
3. Test the application locally
   ↓
4. Follow VERCEL_QUICK_DEPLOY.md (deploy to production)
   ↓
5. Use DEPLOYMENT_CHECKLIST.md to verify everything
```

### For Experienced Developers
```
1. Skim README.md
   ↓
2. Set up MongoDB Atlas (backend/MONGODB_ATLAS_SETUP.md)
   ↓
3. Create .env files (use backend/ENV_TEMPLATE.txt)
   ↓
4. npm install + npm run seed + npm run dev
   ↓
5. Deploy to Vercel (VERCEL_QUICK_DEPLOY.md)
```

---

## ⚡ Super Quick Start (TL;DR)

### Local Development
```bash
# 1. Set up MongoDB Atlas (see backend/QUICK_START.md)

# 2. Backend
cd backend
npm install
# Create .env file with MongoDB URI and other variables
npm run seed
npm run dev

# 3. Frontend (new terminal)
cd frontend
npm install
# Create .env file with VITE_API_URL
npm run dev

# 4. Open http://localhost:5173
```

### Deploy to Vercel
```
1. Set up MongoDB Atlas
2. Push code to GitHub
3. Import to Vercel (backend folder)
   - Add 6 environment variables
4. Import to Vercel again (frontend folder)
   - Add 1 environment variable
5. Update backend FRONTEND_URL
6. Seed database from local machine
7. Done! 🎉
```

See [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md) for detailed steps.

---

## 🗄️ MongoDB Atlas Setup

**Required for both local and production deployment.**

### Quick Steps:
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create free M0 cluster
3. Create database user
4. Whitelist IP: 0.0.0.0/0
5. Get connection string

### Detailed Guide:
📘 [backend/MONGODB_ATLAS_SETUP.md](backend/MONGODB_ATLAS_SETUP.md)

---

## 🔐 Default Login Credentials

After seeding the database:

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

⚠️ **Change these in production!**

---

## 🆘 Common Issues

### "Can't connect to database"
→ Check MongoDB Atlas Network Access (add 0.0.0.0/0)  
→ See [backend/MONGODB_ATLAS_SETUP.md](backend/MONGODB_ATLAS_SETUP.md) - Troubleshooting

### "CORS error in browser"
→ Check `FRONTEND_URL` in backend `.env`  
→ See [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md) - CORS section

### "Can't login after deployment"
→ Make sure you seeded the database  
→ Run `npm run seed` from backend folder

### "Environment variables not working"
→ Frontend variables must start with `VITE_`  
→ See [backend/ENV_TEMPLATE.txt](backend/ENV_TEMPLATE.txt)

### "Build fails on Vercel"
→ Check build logs for specific error  
→ Test `npm run build` locally first

---

## 📞 Getting Help

### Step 1: Check Documentation
- Search relevant guide from the list above
- Check troubleshooting sections
- Review console error messages

### Step 2: Review Logs
- **Local:** Check terminal output
- **Vercel:** Check deployment logs
- **MongoDB:** Check Atlas logs

### Step 3: Verify Configuration
- ✅ All environment variables set?
- ✅ MongoDB Atlas network access configured?
- ✅ Database seeded with data?
- ✅ Correct URLs in configuration?

---

## 🎓 Learning Path

### Week 1: Setup & Local Development
- [ ] Read [README.md](README.md)
- [ ] Set up MongoDB Atlas
- [ ] Run locally using [backend/QUICK_START.md](backend/QUICK_START.md)
- [ ] Explore the application
- [ ] Test all features

### Week 2: Understanding the Code
- [ ] Review project structure
- [ ] Read [FEATURES.md](FEATURES.md)
- [ ] Explore backend API
- [ ] Understand frontend components
- [ ] Review [UI_DESIGN_GUIDE.md](UI_DESIGN_GUIDE.md)

### Week 3: Deployment
- [ ] Deploy to Vercel using [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)
- [ ] Test production deployment
- [ ] Set up custom domain (optional)
- [ ] Configure monitoring

### Week 4: Customization
- [ ] Read [CONTRIBUTING.md](CONTRIBUTING.md)
- [ ] Make your first customization
- [ ] Add new features
- [ ] Share with users

---

## 🎯 What to Do First

### 1️⃣ **First Time Here?**
Start with: [README.md](README.md)  
Understand what LICORD is and what it can do.

### 2️⃣ **Want to Try It Out?**
Start with: [backend/QUICK_START.md](backend/QUICK_START.md)  
Run it locally in 10 minutes.

### 3️⃣ **Ready to Deploy?**
Start with: [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)  
Deploy to production in 15 minutes.

### 4️⃣ **Need Help?**
Start with: [backend/MONGODB_ATLAS_SETUP.md](backend/MONGODB_ATLAS_SETUP.md)  
Most issues are database-related.

---

## ✅ Quick Checklist

Before you start, make sure you have:

**For Local Development:**
- [ ] Node.js installed (v14+)
- [ ] npm installed
- [ ] Code editor (VS Code recommended)
- [ ] Terminal/Command Prompt
- [ ] MongoDB Atlas account

**For Vercel Deployment:**
- [ ] GitHub account
- [ ] Vercel account
- [ ] MongoDB Atlas account
- [ ] Code pushed to GitHub repository

---

## 🎊 You're Ready!

Pick your path from above and get started!

**Quick Links:**
- 🏃 Local: [backend/QUICK_START.md](backend/QUICK_START.md)
- ☁️ Vercel: [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)
- 📚 All Docs: See table above

**Need help?** Every guide has a troubleshooting section!

---

**Made with ❤️ for LICORD**

*Happy coding! 🚀*

