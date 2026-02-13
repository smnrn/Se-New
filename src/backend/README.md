# Jamila Security Agency - Backend API

MySQL-based backend API for the Jamila Security Agency application system.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Create `.env` file:
   ```env
   PORT=8000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=jamila_security_app
   JWT_SECRET=your-secret-key
   ```

3. **Initialize database:**
   ```bash
   npm run db:setup
   ```

4. **Start server:**
   ```bash
   npm run dev
   ```

## Commands

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm run db:setup` - Setup MySQL database
- `npm run db:test` - Test database connection
- `npm run db:reset` - Reset database (⚠️ deletes all data)

## Default Users

- **Admin:** username: `admin`, password: `admin123`
- **HR:** username: `hr_user`, password: `hr123`

## API Endpoints

All endpoints are prefixed with `/api`

### Auth Routes (`/api/auth`)
- `POST /login` - User login
- `POST /logout` - User logout
- `GET /me` - Get current user

### Application Routes (`/api/applications`)
- `POST /` - Create application
- `GET /:id` - Get application details
- `PUT /:id/personal` - Update personal background
- `PUT /:id/educational` - Update educational background
- `PUT /:id/employment` - Update employment background
- `PUT /:id/trainings` - Update trainings & references
- `PUT /:id/certification` - Update certification
- `POST /:id/photo` - Upload photo
- `POST /:id/submit` - Submit application

### Admin Routes (`/api/admin`)
- `GET /applicants` - Get all applicants
- `GET /applicants/:id` - Get applicant details
- `PUT /applicants/:id/status` - Update status
- `POST /applicants/:id/schedule-interview` - Schedule interview
- `POST /applicants/:id/schedule-exam` - Schedule exam
- `GET /dashboard/stats` - Get statistics
- `GET /dashboard/activities` - Get activities

### Applicant Routes (`/api/applicant`)
- `GET /application` - Get own application
- `POST /application/:id/reconsideration` - Request reconsideration

## Database

MySQL database with 11 tables, 4 views, and comprehensive indexes for optimal performance.

See `/database/schema-mysql.sql` for full schema details.
