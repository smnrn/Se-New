# Jamila Security Agency - Complete Setup Guide

## System Requirements

- **Node.js:** v16.0 or higher
- **MySQL:** v8.0 or higher
- **npm:** v7.0 or higher

---

## Step 1: Install Node.js and MySQL

### Install Node.js
Download from: https://nodejs.org/

Verify installation:
```bash
node --version
npm --version
```

### Install MySQL
Download from: https://dev.mysql.com/downloads/mysql/

Verify installation:
```bash
mysql --version
```

---

## Step 2: Clone and Install Dependencies

```bash
# Navigate to project directory
cd jamila-security-app

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

---

## Step 3: Configure MySQL Database

### Start MySQL Server
```bash
# Windows
net start MySQL80

# macOS/Linux
sudo systemctl start mysql
# or
sudo service mysql start
```

### Login to MySQL
```bash
mysql -u root -p
```

### Create Database (Optional - setup script does this)
```sql
CREATE DATABASE jamila_security_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

---

## Step 4: Configure Environment Variables

### Create Backend .env File

Create `/backend/.env` file:

```env
# Server Configuration
PORT=8000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173

# MySQL Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=jamila_security_app

# JWT Configuration
JWT_SECRET=your-random-secret-key-min-32-characters-long
JWT_EXPIRES_IN=7d

# File Upload
MAX_FILE_SIZE=5242880
```

⚠️ **Important:** Replace `YOUR_MYSQL_PASSWORD` with your actual MySQL root password!

---

## Step 5: Setup Database

```bash
cd backend
npm run db:setup
```

This will:
- Create the database (if not exists)
- Create all 12 tables
- Create 4 views
- Create triggers and indexes
- Insert default admin and HR users

Expected output:
```
✅ Database connected successfully
✅ Created 12 tables
✅ Created 4 views
✅ Default users (2)
   • admin (admin@jamilasecurity.com) - admin
   • hr_user (hr@jamilasecurity.com) - hr
```

---

## Step 6: Test Database Connection

```bash
npm run db:test
```

This verifies:
- Database connection
- All tables exist
- All views exist
- Triggers are working
- Default users are created
- Indexes are properly set up

---

## Step 7: Create Upload Directories

```bash
# Create uploads directory for photos
mkdir -p backend/uploads/photos
```

---

## Step 8: Start the Application

### Terminal 1 - Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
✅ Database connected successfully
🚀 Server running on port 8000
📊 Environment: development
🔗 API URL: http://localhost:8000
```

### Terminal 2 - Start Frontend

```bash
# From project root
npm run dev
```

Expected output:
```
  VITE v... ready in ... ms
  
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## Step 9: Access the Application

### Frontend Application
**URL:** http://localhost:5173

### Login Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**HR Account:**
- Username: `hr_user`
- Password: `hr123`

⚠️ **Change these passwords immediately in production!**

---

## Verification Checklist

- [ ] MySQL server is running
- [ ] Node.js and npm are installed
- [ ] Backend dependencies installed (`backend/node_modules` exists)
- [ ] Frontend dependencies installed (`node_modules` exists)
- [ ] `.env` file created in `/backend` with correct MySQL password
- [ ] Database setup completed successfully
- [ ] Upload directories created
- [ ] Backend server running on port 8000
- [ ] Frontend running on port 5173
- [ ] Can login with admin credentials

---

## Common Issues and Solutions

### Issue 1: "Database connection failed"

**Solution:**
1. Check if MySQL is running: `mysql --version`
2. Verify password in `/backend/.env`
3. Test MySQL connection: `mysql -u root -p`

### Issue 2: "Port 8000 already in use"

**Solution:**
Change PORT in `/backend/.env`:
```env
PORT=8001
```

### Issue 3: "Cannot find module"

**Solution:**
```bash
# Reinstall backend dependencies
cd backend
rm -rf node_modules
npm install

# Reinstall frontend dependencies
cd ..
rm -rf node_modules
npm install
```

### Issue 4: "ER_ACCESS_DENIED_ERROR"

**Solution:**
1. Verify MySQL username and password
2. Grant permissions:
```sql
GRANT ALL PRIVILEGES ON jamila_security_app.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

### Issue 5: "CORS Error"

**Solution:**
Update `CORS_ORIGIN` in `/backend/.env`:
```env
CORS_ORIGIN=http://localhost:5173
```

---

## Database Management Commands

```bash
cd backend

# Setup database (first time)
npm run db:setup

# Test database connection
npm run db:test

# Reset database (⚠️ deletes all data)
npm run db:reset
```

---

## Development Commands

### Backend Commands
```bash
cd backend

# Start development server (auto-reload)
npm run dev

# Start production server
npm start
```

### Frontend Commands
```bash
# From project root

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
/
├── backend/
│   ├── config/
│   │   └── database.js         (MySQL connection pool)
│   ├── database/
│   │   ├── schema-mysql.sql    (Complete database schema)
│   │   └── setup.js            (Unified setup/test/reset script)
│   ├── middleware/
│   │   └── auth.js             (JWT authentication)
│   ├── routes/
│   │   ├── auth.js             (Login/logout)
│   │   ├── applications.js     (Application CRUD)
│   │   ├── admin.js            (Admin endpoints)
│   │   └── applicant.js        (Applicant endpoints)
│   ├── utils/
│   │   └── dataPipeline.js     (Data sanitization)
│   ├── uploads/                (Created during setup)
│   ├── .env                    (You create this)
│   ├── package.json
│   └── server.js               (Entry point)
│
├── components/                 (React components)
├── services/                   (API services)
├── data/                       (Philippine locations data)
├── README.md                   (Project overview)
├── SETUP.md                    (This file)
└── package.json

```

---

## Database Schema Overview

### Tables (12)
1. **users** - User accounts (admin, hr, applicant)
2. **applications** - Application tracking
3. **personal_background** - Personal info with cascading addresses
4. **educational_background** - Education history
5. **employment_background** - Work experience
6. **trainings** - Training records
7. **job_references** - Character references
8. **certifications** - Application signatures
9. **interview_schedule** - Interview scheduling
10. **exam_schedule** - Exam scheduling
11. **activity_logs** - System audit trail
12. **application_status_history** - Status change tracking

### Cascading Address Fields
- `present_province` → `present_city` → `present_barangay`
- `permanent_province` → `permanent_city` → `permanent_barangay`

---

## API Endpoints

### Base URL
`http://localhost:8000/api`

### Authentication
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

### Applications (Requires Auth)
- `POST /applications`
- `GET /applications/:id`
- `PUT /applications/:id/personal`
- `PUT /applications/:id/educational`
- `PUT /applications/:id/employment`
- `PUT /applications/:id/trainings`
- `PUT /applications/:id/certification`
- `POST /applications/:id/photo`
- `POST /applications/:id/submit`

### Admin Routes (Requires Admin/HR Role)
- `GET /admin/applicants`
- `GET /admin/applicants/:id`
- `PUT /admin/applicants/:id/status`
- `POST /admin/applicants/:id/schedule-interview`
- `POST /admin/applicants/:id/schedule-exam`
- `GET /admin/dashboard/stats`
- `GET /admin/dashboard/activities`

### Applicant Routes (Requires Applicant Role)
- `GET /applicant/application`
- `POST /applicant/application/:id/reconsideration`

---

## Production Deployment Checklist

Before deploying to production:

- [ ] Change all default passwords
- [ ] Generate strong `JWT_SECRET` (min 32 characters)
- [ ] Set `NODE_ENV=production`
- [ ] Update `CORS_ORIGIN` to production domain
- [ ] Configure SSL/TLS certificates
- [ ] Set up database backups
- [ ] Configure rate limiting
- [ ] Review file upload limits
- [ ] Set up error logging
- [ ] Configure firewall rules
- [ ] Use environment variables for all secrets
- [ ] Test all API endpoints
- [ ] Perform security audit

---

## Support

For issues, check:
1. This setup guide
2. `/README.md` - Project overview
3. `/backend/README.md` - Backend API docs

---

**Last Updated:** February 2026