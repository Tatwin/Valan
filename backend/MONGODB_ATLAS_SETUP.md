# MongoDB Atlas Setup Guide

This guide will help you configure MongoDB Atlas for the LICORD backend.

## Step 1: Create a MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** or **"Sign In"** if you already have an account
3. Create a new account or sign in with Google/GitHub

## Step 2: Create a New Cluster

1. After logging in, click **"Build a Database"** or **"Create"**
2. Choose the **FREE** tier (M0 Sandbox)
3. Select your preferred cloud provider and region (choose the closest to your users)
4. Click **"Create Cluster"** (this may take 1-3 minutes)

## Step 3: Create a Database User

1. On the left sidebar, click **"Database Access"** under Security
2. Click **"Add New Database User"**
3. Choose **"Password"** as authentication method
4. Enter a username (e.g., `licordadmin`)
5. Click **"Autogenerate Secure Password"** or enter your own password
6. **IMPORTANT:** Copy and save this password - you'll need it for the connection string
7. Under "Database User Privileges", select **"Read and write to any database"**
8. Click **"Add User"**

## Step 4: Configure Network Access

1. On the left sidebar, click **"Network Access"** under Security
2. Click **"Add IP Address"**
3. For development, click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - **Note:** For production, add only specific IP addresses
4. Click **"Confirm"**

## Step 5: Get Your Connection String

1. Go back to **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Select **"Connect your application"**
4. Choose **"Node.js"** as the driver
5. Copy the connection string - it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 6: Configure Your Backend

1. Open the `backend/.env` file
2. Replace the `MONGODB_URI` value with your connection string:
   ```env
   MONGODB_URI=mongodb+srv://licordadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/licord?retryWrites=true&w=majority
   ```
3. Make sure to:
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password (the one you copied earlier)
   - Replace `<cluster-url>` with your cluster URL (e.g., `cluster0.xxxxx.mongodb.net`)
   - Add the database name after the cluster URL (e.g., `/licord`)

### Example:
```env
MONGODB_URI=mongodb+srv://licordadmin:MySecurePass123@cluster0.abc1234.mongodb.net/licord?retryWrites=true&w=majority
```

## Step 7: Update Other Environment Variables

Also update these in your `.env` file:

```env
JWT_SECRET=generate_a_random_secure_string_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Generate a secure JWT_SECRET:
You can use Node.js to generate a secure random string:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Step 8: Test the Connection

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

4. You should see:
   ```
   MongoDB Atlas Connected: cluster0.xxxxx.mongodb.net
   Database: licord
   Server running in development mode on port 5000
   ```

## Step 9: Seed the Database (Optional)

To populate your database with sample data:

```bash
npm run seed
```

This will create:
- Default admin, teacher, and student users
- Sample classes
- Sample attendance records

## Troubleshooting

### Connection Timeout
- Check that your IP address is whitelisted in Network Access
- Verify your username and password are correct
- Ensure your cluster is active (not paused)

### Authentication Failed
- Double-check the username and password in your connection string
- Make sure there are no special characters that need URL encoding
- Special characters in passwords should be URL encoded:
  - `@` → `%40`
  - `:` → `%3A`
  - `/` → `%2F`
  - `?` → `%3F`
  - `#` → `%23`
  - `[` → `%5B`
  - `]` → `%5D`

### Database Not Created
- The database will be automatically created when you first insert data
- Run the seed script to create the database and collections

## Production Deployment

For production environments:

1. **Network Access:**
   - Remove "Allow Access from Anywhere"
   - Add specific IP addresses of your deployment servers

2. **Environment Variables:**
   - Set `NODE_ENV=production`
   - Use strong, unique `JWT_SECRET`
   - Update `FRONTEND_URL` to your production domain

3. **Database User:**
   - Consider creating a user with minimal required privileges
   - Use strong, unique passwords

4. **Monitoring:**
   - Set up MongoDB Atlas alerts
   - Monitor connection pooling and performance metrics
   - Review slow queries regularly

## Additional Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Connection Strings](https://docs.mongodb.com/manual/reference/connection-string/)

## Support

If you encounter issues:
1. Check the MongoDB Atlas logs in the Atlas dashboard
2. Review the backend server logs
3. Verify all environment variables are set correctly
4. Ensure your MongoDB Atlas cluster is running

