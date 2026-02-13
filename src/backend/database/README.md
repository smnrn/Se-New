# Database Setup - MySQL Native

This folder contains the MySQL database setup for the Jamila Security Agency Application System.

## Files

### 📄 schema-mysql.sql
Complete MySQL database schema including:
- 12 tables (users, applications, personal_background, educational_background, employment_background, trainings, job_references, certifications, interview_schedule, exam_schedule, activity_logs, application_status_history)
- 4 views (application details, upcoming interviews, upcoming exams, application statistics)
- 41 optimized indexes
- Triggers for automatic status tracking
- Default admin and HR user accounts

### 🔧 setup.js
Unified database management script for:
- **Setup** - Initialize database (first time)
- **Test** - Verify connection and structure
- **Reset** - Delete all data and recreate schema

## Quick Start

```bash
# Setup database (first time)
npm run db:setup

# Test connection and verify setup
npm run db:test

# Reset database (⚠️ deletes all data!)
npm run db:reset
```

## Configuration

Update your `/backend/.env` file:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=jamila_security_app
```

## Database Structure

**12 Tables:**
- users
- applications
- personal_background (with cascading Philippine addresses)
- educational_background
- employment_background
- trainings
- job_references
- certifications
- interview_schedule
- exam_schedule
- activity_logs
- application_status_history

**4 Views:**
- vw_application_details
- vw_upcoming_interviews
- vw_upcoming_exams
- vw_application_statistics

**Features:**
- Cascading address dropdowns (Province → City → Barangay)
- Automatic username/password generation
- Role-based access (admin, hr, applicant)
- Complete audit trail
- Interview and exam scheduling

## Default Users

After setup, two default users are created:

**Admin:**
- Username: `admin`
- Password: `admin123`
- Email: admin@jamilasecurity.com

**HR:**
- Username: `hr_user`
- Password: `hr123`
- Email: hr@jamilasecurity.com

⚠️ **Change these passwords in production!**

## 100% MySQL Native

This system uses **MySQL only** - no PostgreSQL or other databases. All scripts use the `mysql2` Node.js driver with native MySQL syntax.

---

**Last Updated:** February 2026
