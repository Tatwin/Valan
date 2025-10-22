# MongoDB Atlas Setup Checklist

Use this checklist to ensure your MongoDB Atlas configuration is complete and correct.

## ✅ Pre-Setup Checklist

- [ ] You have a valid email address
- [ ] You have internet connectivity
- [ ] Node.js is installed (v14 or higher)
- [ ] Backend dependencies are installed (`npm install`)

## 🔧 MongoDB Atlas Configuration

### Step 1: Account & Cluster
- [ ] Created MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
- [ ] Verified email address
- [ ] Created a new cluster (M0 - Free tier)
- [ ] Cluster is active and running (not paused)
- [ ] Noted cluster URL (e.g., `cluster0.xxxxx.mongodb.net`)

### Step 2: Database User
- [ ] Created database user via "Database Access"
- [ ] **Username:** _________________ (write it down!)
- [ ] **Password:** _________________ (write it down!)
- [ ] User has "Read and write to any database" permission
- [ ] Checked if password contains special characters (will need URL encoding)

### Step 3: Network Access
- [ ] Added IP address via "Network Access"
- [ ] For development: Selected "Allow Access from Anywhere" (0.0.0.0/0)
- [ ] For production: Added specific server IP addresses
- [ ] IP whitelist entry shows as "Active"

### Step 4: Connection String
- [ ] Clicked "Connect" on cluster
- [ ] Selected "Connect your application"
- [ ] Chose "Node.js" driver
- [ ] Copied connection string
- [ ] Connection string format verified:
  ```
  mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
  ```

## 📝 Backend Configuration

### Environment File Setup
- [ ] Created `.env` file in `backend` folder (or use `ENV_TEMPLATE.txt` as reference)
- [ ] Added `MONGODB_URI` with your connection string
- [ ] Replaced `<username>` with your database username
- [ ] Replaced `<password>` with your database password (URL-encoded if needed)
- [ ] Replaced `<cluster-url>` with your cluster URL
- [ ] Set database name to `licord` (or your preferred name)
- [ ] Added `JWT_SECRET` (minimum 32 characters)
- [ ] Set `JWT_EXPIRE` to `7d`
- [ ] Set `PORT` to `5000`
- [ ] Set `NODE_ENV` to `development`
- [ ] Set `FRONTEND_URL` to `http://localhost:5173`

### Example .env File:
```env
MONGODB_URI=mongodb+srv://licordadmin:SecurePass123@cluster0.abc123.mongodb.net/licord?retryWrites=true&w=majority
JWT_SECRET=super_secret_jwt_key_min_32_characters_long
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## 🧪 Testing

### Connection Test
- [ ] Run `npm run dev` from backend folder
- [ ] Server starts without errors
- [ ] See "MongoDB Atlas Connected: cluster0.xxxxx.mongodb.net" in console
- [ ] See "Database: licord" (or your database name) in console
- [ ] Visit http://localhost:5000/api/health
- [ ] Receive successful JSON response

### Database Seeding
- [ ] Run `npm run seed` from backend folder
- [ ] Script completes without errors
- [ ] See "Database seeded successfully!" message
- [ ] Login credentials are displayed in console
- [ ] Check MongoDB Atlas "Browse Collections" to verify data

### API Testing
- [ ] Backend server is running (`npm run dev`)
- [ ] Health check works: http://localhost:5000/api/health
- [ ] No error messages in console
- [ ] Can see activity in MongoDB Atlas Metrics

## 🔒 Security Checklist

### Development
- [ ] `.env` file is in `.gitignore`
- [ ] `.env` file is NOT committed to version control
- [ ] Using "Allow Access from Anywhere" for easier development
- [ ] JWT_SECRET is set (even if simple for dev)

### Production
- [ ] Strong, unique database password (min 12 characters, mixed case, numbers, symbols)
- [ ] Strong, unique JWT_SECRET (min 32 characters, generated randomly)
- [ ] Network Access set to specific IP addresses only
- [ ] Database user has minimal required permissions
- [ ] `NODE_ENV` set to `production`
- [ ] CORS configured for production frontend domain
- [ ] SSL/TLS enabled (MongoDB Atlas does this by default)
- [ ] Connection string stored securely (environment variables, not in code)

## 🐛 Troubleshooting Checklist

### If connection fails:

**"MongoServerError: bad auth"**
- [ ] Username is correct
- [ ] Password is correct
- [ ] Special characters in password are URL-encoded
- [ ] Database user exists in "Database Access"

**"MongoNetworkError: connection timeout"**
- [ ] IP address is whitelisted in "Network Access"
- [ ] Cluster is active (not paused)
- [ ] Internet connection is working
- [ ] Firewall is not blocking MongoDB ports

**"Cannot find module '.env'"**
- [ ] `.env` file exists in `backend` folder
- [ ] `.env` filename is correct (not `.env.txt`)
- [ ] Restart the server after creating `.env`

**"MONGODB_URI is not defined"**
- [ ] `.env` file is in the correct location (`backend/.env`)
- [ ] `MONGODB_URI` variable is spelled correctly
- [ ] No extra spaces around `=` in `.env` file
- [ ] `dotenv` package is installed

## 📚 Reference Documents

Based on your needs, consult these documents:

| Document | When to Use |
|----------|-------------|
| `QUICK_START.md` | Fast setup in under 10 minutes |
| `MONGODB_ATLAS_SETUP.md` | Detailed step-by-step instructions |
| `ENV_TEMPLATE.txt` | Environment variable reference |
| `../README.md` | Full project documentation |
| `../DEPLOYMENT.md` | Production deployment guide |

## 🎯 Success Criteria

You've successfully set up MongoDB Atlas when:

✅ Backend server starts without errors  
✅ "MongoDB Atlas Connected" appears in console  
✅ Health check endpoint returns successful response  
✅ Database seeding completes successfully  
✅ Can see collections in MongoDB Atlas dashboard  
✅ Frontend can communicate with backend API  

## 🆘 Need Help?

1. **Check Console Logs:** Most errors are clearly explained in the terminal output
2. **MongoDB Atlas Logs:** Check the logs in your Atlas dashboard
3. **Verify Environment Variables:** Print `process.env.MONGODB_URI` to check if it's loaded
4. **Test Connection String:** Use MongoDB Compass to test the connection string
5. **Review Documentation:** See `MONGODB_ATLAS_SETUP.md` for detailed instructions

## 📞 Common Issues & Solutions

### Password Contains Special Characters
**Problem:** Connection fails with "bad auth"  
**Solution:** URL-encode special characters:
- `@` → `%40`
- `:` → `%3A`
- `/` → `%2F`
- `?` → `%3F`
- `#` → `%23`
- `[` → `%5B`
- `]` → `%5D`

Example: `P@ss#word` → `P%40ss%23word`

### IP Not Whitelisted
**Problem:** Connection timeout or network error  
**Solution:** 
1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Wait 1-2 minutes for changes to propagate

### .env File Not Loading
**Problem:** Environment variables are undefined  
**Solution:**
1. Ensure `.env` is in the `backend` folder (not root)
2. Check file name is exactly `.env` (not `.env.txt`)
3. Restart the server
4. Verify `dotenv` is installed and required in `server.js`

### Database Not Creating
**Problem:** Database doesn't appear in Atlas  
**Solution:**
1. The database is created on first write operation
2. Run `npm run seed` to populate data
3. Check "Browse Collections" in Atlas
4. Refresh the page if needed

---

**🎉 Once all items are checked, your MongoDB Atlas setup is complete!**

If you encounter issues not listed here, see `MONGODB_ATLAS_SETUP.md` for more detailed troubleshooting.

