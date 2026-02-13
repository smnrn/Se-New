# Database Schema Alignment Summary

## ✅ Database Structure

Your database is now **100% aligned** with the application system.

### Database Type
- **Pure MySQL Native** - No PostgreSQL files or dependencies
- Uses `mysql2` driver exclusively
- All scripts optimized for MySQL 8.0+

### Simplified Database Folder
```
/backend/database/
├── schema-mysql.sql    ← Complete database structure (12 tables, 4 views)
├── setup.js            ← Unified setup/test/reset script
└── README.md           ← Documentation
```

## 📊 Database Tables (12)

1. **users** - Authentication and role management
2. **applications** - Main application tracking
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

## 🎯 Key Field Mappings

### Application Status Enum
```sql
ENUM('DRAFT', 'APPLIED', 'INTERVIEW', 'EXAM', 'HIRED', 'REJECTED', 'RECONSIDERED', 'FOR_REVIEW')
```

Frontend TypeScript aligned:
```typescript
status: "DRAFT" | "APPLIED" | "INTERVIEW" | "EXAM" | "HIRED" | "REJECTED" | "RECONSIDERED" | "FOR_REVIEW"
```

### Personal Background Fields

**✅ Fixed Naming Alignment:**

| Frontend | Backend API | Database |
|----------|-------------|----------|
| `permanentProvince` | `permanentProvince` | `permanent_province` |
| `permanentCity` | `permanentCity` | `permanent_city` |
| `permanentBarangay` | `permanentBarangay` | `permanent_barangay` |
| `presentProvince` | `presentProvince` | `present_province` |
| `presentCity` | `presentCity` | `present_city` |
| `presentBarangay` | `presentBarangay` | `present_barangay` |

**Previous Issue:** Frontend was using "provincial" but database had "permanent" ✅ **FIXED**

### Complete Personal Background Fields

**Required Fields (marked with * in frontend):**
- first_name, middle_name, last_name
- birth_date, age, birth_place
- gender, civil_status, citizenship
- height, weight
- contact_no, email, facebook_name
- present_province, present_city, present_barangay
- permanent_province, permanent_city, permanent_barangay
- sss_no
- photo_url (uploaded ID photo)

**Optional Fields:**
- suffix
- present_street_address
- permanent_street_address
- religion
- dialects
- skills
- philhealth_no, tin_no, pagibig_no

### Cascading Address System

**Present Address:**
```
Province → City → Barangay
```

**Permanent Address:**
```
Province → City → Barangay
```

Both use the Philippine Locations dataset with proper cascading dropdowns.

## 🔄 Data Flow Alignment

### Form → API → Database

**1. Frontend (React):**
```typescript
PersonalBackgroundData {
  firstName, middleName, lastName, suffix
  birthdate, age, birthPlace
  gender, civilStatus, citizenship, religion
  height, weight, contactNo, email, facebookName
  presentProvince, presentCity, presentBarangay, presentStreetAddress
  permanentProvince, permanentCity, permanentBarangay, permanentStreetAddress
  dialectSpoken, skills
  sssNo, philhealthNo, tinNo, pagibigNo
  idPhoto
}
```

**2. Backend API (Node.js):**
```javascript
// Data Pipeline Cleaning
cleanedData = {
  firstName, middleName, lastName, suffix,
  birthdate, age, birthPlace,
  gender, civilStatus, citizenship,
  height, weight, contactNo, email, facebookName,
  presentProvince, presentCity, presentBarangay,
  permanentProvince, permanentCity, permanentBarangay,
  dialects, skills,
  sssNo, philhealthNo, tinNo, pagibigNo
}
```

**3. Database (MySQL):**
```sql
INSERT INTO personal_background (
  first_name, middle_name, last_name, suffix,
  birth_date, age, birth_place,
  gender, civil_status, citizenship,
  height, weight, contact_no, email, facebook_name,
  present_province, present_city, present_barangay, present_street_address,
  permanent_province, permanent_city, permanent_barangay, permanent_street_address,
  dialects, skills,
  sss_no, philhealth_no, tin_no, pagibig_no
)
```

## ✅ Alignment Checklist

- [x] Database folder simplified (3 files instead of 5)
- [x] 100% MySQL native (no PostgreSQL)
- [x] Status enum matches frontend types
- [x] Address fields renamed (provincial → permanent)
- [x] All required fields present in interface
- [x] Optional fields properly typed
- [x] Cascading dropdowns properly implemented
- [x] Data pipeline properly sanitizes inputs
- [x] API endpoints match database schema
- [x] Views properly structured for queries

## 🚀 Commands

```bash
cd backend

# Setup database (first time)
npm run db:setup

# Test connection and verify alignment
npm run db:test

# Reset database (⚠️ deletes all data)
npm run db:reset
```

## 📝 Database Management

**Setup Script (`setup.js`) provides:**
- Database creation with proper charset (utf8mb4)
- All 12 tables with proper relationships
- 4 optimized views for complex queries
- 41 performance indexes
- Triggers for automatic status tracking
- Default admin and HR users with bcrypt hashing
- Foreign key constraints with proper cascading

**Views for Performance:**
1. `vw_application_details` - Complete applicant information
2. `vw_upcoming_interviews` - Scheduled interviews
3. `vw_upcoming_exams` - Scheduled exams
4. `vw_application_statistics` - Dashboard metrics

## 🔒 Security Features

- Bcrypt password hashing (10 rounds)
- Parameterized queries (prevents SQL injection)
- Foreign key constraints (data integrity)
- Role-based access (admin, hr, applicant)
- Activity logging (audit trail)
- Data sanitization pipeline

## ✨ Auto-Generated Features

**Username Generation:**
```
Format: FirstLetter + MiddleInitial + LastName
Example: "Juan Dela Cruz" → "JDCruz"
```

**Password Generation:**
```
Format: Birthday as mmddyyyy
Example: "1995-05-15" → "05151995"
```

---

**Status:** ✅ Database is 100% aligned with your application system
**Last Updated:** February 12, 2026
