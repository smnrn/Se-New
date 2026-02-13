# Jamila & Co. Security Services - Application System

A comprehensive web-based application system for Jamila & Co. Security Services featuring a 5-step application form, admin dashboard, applicant portal, and MySQL database integration.

---

## 🚀 Quick Setup

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Clone & Install

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `/backend` directory:

```env
# Server Configuration
PORT=8000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173

# MySQL Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=jamila_security_app

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# File Upload
MAX_FILE_SIZE=5242880
```

### 3. Database Setup

```bash
cd backend
npm run db:setup
```

This will:
- Create the MySQL database
- Set up all tables, views, and triggers
- Create default admin and HR users

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The application will be available at:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8000

---

## 👤 Default Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**HR Account:**
- Username: `hr_user`
- Password: `hr123`

⚠️ **Change these passwords in production!**

---

## 📋 Database Commands

```bash
# Test database connection
npm run db:test

# Reset database (⚠️ deletes all data)
npm run db:reset

# Start backend server
npm start

# Start backend in development mode
npm run dev
```

---

## 🗄️ Database Schema

The system uses 11 tables with cascading address fields:

- **users** - Authentication and roles
- **applications** - Application tracking
- **personal_background** - Personal info with cascading Philippine addresses
- **educational_background** - Education history
- **employment_background** - Work history
- **trainings** - Training records
- **job_references** - Character references
- **certifications** - Application certification
- **interview_schedule** - Interview scheduling
- **exam_schedule** - Exam scheduling
- **activity_logs** - System audit trail
- **application_status_history** - Status change tracking

---

## 🔑 Key Features

### Applicant Features
- 5-step application form with progress tracking
- Cascading Philippine address dropdowns (Province → City → Barangay)
- Employment background auto-population with "N/A"
- Sample guide modals for assistance
- Data privacy notice with age validation (45-year limit)
- Automatic username/password generation after submission
- Application status tracking
- Reconsideration request functionality
- Interview and exam schedule viewing

### Admin/HR Features
- Comprehensive dashboard with statistics
- Applicant management and filtering
- Application status updates
- Interview scheduling (online/face-to-face)
- Exam scheduling
- Activity logs and audit trail
- Reports generation
- Detailed applicant profile viewing

### Technical Features
- MySQL database with 41 optimized indexes
- Enterprise-grade data sanitization pipeline
- JWT-based authentication
- Role-based access control (admin/hr/applicant)
- File upload support for photos and certificates
- Responsive design with golden accents (#d2a63c)
- Real-time form validation
- Data retention between sections

---

## 🎨 Design System

- **Theme:** Light beige (#f3f3e6) background
- **Containers:** White with golden borders
- **Text:** Dark (#1d1912)
- **Accents:** Golden yellow (#d2a63c)
- **Gradient:** Black to golden yellow

---

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Applications
- `POST /api/applications` - Create application
- `GET /api/applications/:id` - Get application
- `PUT /api/applications/:id/personal` - Update personal info
- `PUT /api/applications/:id/educational` - Update education
- `PUT /api/applications/:id/employment` - Update employment
- `PUT /api/applications/:id/trainings` - Update trainings
- `PUT /api/applications/:id/certification` - Update certification
- `POST /api/applications/:id/photo` - Upload photo
- `POST /api/applications/:id/submit` - Submit application

### Admin
- `GET /api/admin/applicants` - Get all applicants
- `GET /api/admin/applicants/:id` - Get applicant details
- `PUT /api/admin/applicants/:id/status` - Update status
- `POST /api/admin/applicants/:id/schedule-interview` - Schedule interview
- `POST /api/admin/applicants/:id/schedule-exam` - Schedule exam
- `GET /api/admin/dashboard/stats` - Get statistics
- `GET /api/admin/dashboard/activities` - Get recent activities

### Applicant
- `GET /api/applicant/application` - Get own application
- `POST /api/applicant/application/:id/reconsideration` - Request reconsideration

---

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based middleware protection
- SQL injection prevention
- Input validation and sanitization
- CORS configuration
- File type validation for uploads
- Rate limiting ready

---

## 📦 Tech Stack

**Frontend:**
- React with TypeScript
- Tailwind CSS v4
- React Router
- Lucide React Icons
- Zustand (state management)

**Backend:**
- Node.js
- Express.js
- MySQL2
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads
- Express Validator

---

## 🛠️ Troubleshooting

**Database connection failed:**
1. Check MySQL is running
2. Verify credentials in `.env`
3. Ensure database exists: `CREATE DATABASE jamila_security_app;`

**Port already in use:**
```bash
# Change PORT in .env file
PORT=8001
```

**CORS errors:**
```bash
# Update CORS_ORIGIN in .env
CORS_ORIGIN=http://localhost:YOUR_FRONTEND_PORT
```

---

## 📞 Support

For issues or questions, check the database schema in `/backend/database/schema-mysql.sql` or run:

```bash
npm run db:test
```

This will verify your database setup and show detailed diagnostics.

---

## ⚠️ Production Deployment

Before deploying to production:

1. Change all default passwords
2. Update `JWT_SECRET` to a strong random value
3. Set `NODE_ENV=production`
4. Configure proper CORS origins
5. Set up SSL/TLS certificates
6. Configure database backups
7. Review and harden security settings
8. Set up proper logging
9. Configure rate limiting
10. Review file upload size limits

---

**Last Updated:** February 2026
