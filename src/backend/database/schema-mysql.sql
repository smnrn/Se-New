-- =====================================================
-- JAMILA SECURITY AGENCY - MySQL Database Schema
-- Personal Background Form Application System
-- =====================================================
-- This schema supports:
-- - 5-step application process
-- - Cascading Philippine address dropdowns
-- - Role-based authentication (admin/applicant)
-- - Interview & exam scheduling
-- - Application status tracking with reconsideration
-- - Automatic username/password generation
-- =====================================================

-- Drop existing database if needed (CAUTION!)
-- DROP DATABASE IF EXISTS jamila_security_app;

-- Create database
CREATE DATABASE IF NOT EXISTS jamila_security_app
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE jamila_security_app;

-- =====================================================
-- TABLE: users
-- Purpose: Store user authentication and role information
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'hr', 'applicant') NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  last_login DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_username (username),
  INDEX idx_users_email (email),
  INDEX idx_users_role (role),
  INDEX idx_users_active (is_active),
  INDEX idx_users_created_at (created_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: applications
-- Purpose: Main application tracking table
-- =====================================================
CREATE TABLE IF NOT EXISTS applications (
  id VARCHAR(20) PRIMARY KEY,
  user_id INT DEFAULT NULL,
  status ENUM('DRAFT', 'APPLIED', 'INTERVIEW', 'EXAM', 'HIRED', 'REJECTED', 'RECONSIDERED', 'FOR_REVIEW') DEFAULT 'DRAFT',
  applied_date DATETIME,
  reviewed_date DATETIME,
  reconsideration_date DATETIME,
  reconsideration_reason TEXT,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_applications_user_id (user_id),
  INDEX idx_applications_status (status),
  INDEX idx_applications_applied_date (applied_date DESC),
  INDEX idx_applications_status_date (status, applied_date DESC),
  INDEX idx_applications_updated_at (updated_at DESC),
  INDEX idx_applications_reconsideration (status) -- WHERE status = 'RECONSIDERED' (partial index not directly supported in MySQL)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: personal_background
-- Purpose: Store complete personal information with cascading address fields
-- =====================================================
CREATE TABLE IF NOT EXISTS personal_background (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  
  -- Basic Personal Information
  first_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  last_name VARCHAR(100) NOT NULL,
  suffix VARCHAR(20),
  
  -- Birth Information
  birth_date DATE NOT NULL,
  age INT NOT NULL,
  birth_place VARCHAR(255) NOT NULL,
  
  -- Personal Details
  gender VARCHAR(20) NOT NULL,
  civil_status VARCHAR(30) NOT NULL,
  citizenship VARCHAR(100) NOT NULL,
  religion VARCHAR(100),
  
  -- Physical Attributes
  height VARCHAR(20) NOT NULL,
  weight VARCHAR(20) NOT NULL,
  
  -- Contact Information
  contact_no VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  facebook_name VARCHAR(255) NOT NULL,
  
  -- Present Address (Cascading Fields)
  present_province VARCHAR(100) NOT NULL,
  present_city VARCHAR(100) NOT NULL,
  present_barangay VARCHAR(255) NOT NULL,
  present_street_address TEXT,
  
  -- Permanent Address (Cascading Fields) - previously "Provincial Address"
  permanent_province VARCHAR(100) NOT NULL,
  permanent_city VARCHAR(100) NOT NULL,
  permanent_barangay VARCHAR(255) NOT NULL,
  permanent_street_address TEXT,
  
  -- Government IDs
  sss_no VARCHAR(30) NOT NULL,
  philhealth_no VARCHAR(30),
  tin_no VARCHAR(30),
  pagibig_no VARCHAR(30),
  
  -- Additional Information
  dialects VARCHAR(255),
  skills TEXT,
  
  -- Photo
  photo_url VARCHAR(500),
  
  -- Timestamps
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_personal_application_id (application_id),
  INDEX idx_personal_email (email),
  INDEX idx_personal_name (last_name, first_name),
  INDEX idx_personal_contact (contact_no),
  INDEX idx_personal_age (age),
  INDEX idx_personal_present_province (present_province),
  INDEX idx_personal_permanent_province (permanent_province),
  INDEX idx_personal_created_at (created_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: educational_background
-- Purpose: Store educational history for all levels
-- =====================================================
CREATE TABLE IF NOT EXISTS educational_background (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  level ENUM('elementary', 'highschool', 'college', 'vocational', 'postgraduate') NOT NULL,
  school_name VARCHAR(255) NOT NULL,
  school_address TEXT,
  from_year VARCHAR(10),
  to_year VARCHAR(10),
  highest_grade VARCHAR(50),
  course_program VARCHAR(255),
  honors VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_educational_application_id (application_id),
  INDEX idx_educational_level (level),
  INDEX idx_educational_school (school_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: employment_background
-- Purpose: Store employment history
-- =====================================================
CREATE TABLE IF NOT EXISTS employment_background (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  company VARCHAR(255) NOT NULL,
  position VARCHAR(100) NOT NULL,
  address TEXT,
  from_date VARCHAR(50),
  to_date VARCHAR(50),
  contact_person VARCHAR(100),
  contact_number VARCHAR(20),
  detachment_name VARCHAR(255),
  reason_for_leaving TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_employment_application_id (application_id),
  INDEX idx_employment_company (company),
  INDEX idx_employment_position (position)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: trainings
-- Purpose: Store training and certification records
-- =====================================================
CREATE TABLE IF NOT EXISTS trainings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  title VARCHAR(255) NOT NULL,
  institution VARCHAR(255),
  date VARCHAR(50),
  duration VARCHAR(100),
  venue VARCHAR(255),
  mentor VARCHAR(100),
  certificate_url VARCHAR(500),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_trainings_application_id (application_id),
  INDEX idx_trainings_title (title)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: job_references
-- Purpose: Store character/job references
-- =====================================================
CREATE TABLE IF NOT EXISTS job_references (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  name VARCHAR(100) NOT NULL,
  position VARCHAR(100),
  company VARCHAR(255),
  occupation VARCHAR(100),
  address TEXT,
  contact_no VARCHAR(20),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_references_application_id (application_id),
  INDEX idx_references_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: certifications
-- Purpose: Store application certification/signature
-- =====================================================
CREATE TABLE IF NOT EXISTS certifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  certified BOOLEAN DEFAULT FALSE,
  printed_name VARCHAR(255),
  signature_url VARCHAR(500),
  certified_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_certifications_application_id (application_id),
  INDEX idx_certifications_date (certified_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: interview_schedule
-- Purpose: Schedule and track interviews
-- =====================================================
CREATE TABLE IF NOT EXISTS interview_schedule (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  interview_type ENUM('online', 'facetoface'),
  date_time DATETIME NOT NULL,
  meeting_link VARCHAR(500),
  venue_address TEXT,
  room_number VARCHAR(50),
  interviewer_name VARCHAR(100),
  notes TEXT,
  status ENUM('scheduled', 'completed', 'cancelled', 'rescheduled') DEFAULT 'scheduled',
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id),
  INDEX idx_interview_application_id (application_id),
  INDEX idx_interview_datetime (date_time),
  INDEX idx_interview_type (interview_type),
  INDEX idx_interview_upcoming (date_time, status) -- Combined index for upcoming interviews
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: exam_schedule
-- Purpose: Schedule and track exams
-- =====================================================
CREATE TABLE IF NOT EXISTS exam_schedule (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  date_time DATETIME NOT NULL,
  venue_address TEXT NOT NULL,
  room_number VARCHAR(50),
  exam_type VARCHAR(50),
  duration VARCHAR(50),
  notes TEXT,
  status ENUM('scheduled', 'completed', 'cancelled', 'rescheduled') DEFAULT 'scheduled',
  score DECIMAL(5,2),
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id),
  INDEX idx_exam_application_id (application_id),
  INDEX idx_exam_datetime (date_time),
  INDEX idx_exam_status (status),
  INDEX idx_exam_upcoming (date_time, status) -- Combined index for upcoming exams
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: activity_logs
-- Purpose: Track all system activities for audit trail
-- =====================================================
CREATE TABLE IF NOT EXISTS activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  application_id VARCHAR(20) DEFAULT NULL,
  type VARCHAR(50) NOT NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50),
  entity_id VARCHAR(50),
  message TEXT,
  details JSON,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE SET NULL,
  INDEX idx_activity_user (user_id),
  INDEX idx_activity_application (application_id),
  INDEX idx_activity_created (created_at DESC),
  INDEX idx_activity_type (type, action)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: application_status_history
-- Purpose: Track status changes for applications
-- =====================================================
CREATE TABLE IF NOT EXISTS application_status_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id VARCHAR(20) NOT NULL,
  previous_status VARCHAR(30),
  new_status VARCHAR(30) NOT NULL,
  changed_by INT,
  reason TEXT,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  FOREIGN KEY (changed_by) REFERENCES users(id),
  INDEX idx_status_history_application (application_id),
  INDEX idx_status_history_created (created_at DESC),
  INDEX idx_status_history_changed_by (changed_by)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- VIEWS FOR COMMON QUERIES
-- =====================================================

-- View: Complete application details
CREATE OR REPLACE VIEW vw_application_details AS
SELECT 
    a.id AS application_id,
    a.status,
    a.applied_date,
    a.updated_at,
    u.username,
    u.email AS user_email,
    u.role,
    pb.first_name,
    pb.middle_name,
    pb.last_name,
    pb.suffix,
    pb.age,
    pb.gender,
    pb.contact_no,
    pb.email AS applicant_email,
    pb.present_province,
    pb.present_city,
    pb.present_barangay,
    pb.permanent_province,
    pb.permanent_city,
    pb.permanent_barangay,
    CONCAT(pb.first_name, ' ', COALESCE(pb.middle_name, ''), ' ', pb.last_name, ' ', COALESCE(pb.suffix, '')) AS full_name
FROM applications a
LEFT JOIN users u ON a.user_id = u.id
LEFT JOIN personal_background pb ON a.id = pb.application_id;

-- View: Upcoming interviews
CREATE OR REPLACE VIEW vw_upcoming_interviews AS
SELECT 
    i.id AS interview_id,
    i.application_id,
    i.interview_type,
    i.date_time,
    i.meeting_link,
    i.venue_address,
    i.status,
    pb.first_name,
    pb.last_name,
    pb.contact_no,
    pb.email,
    a.status AS application_status
FROM interview_schedule i
JOIN applications a ON i.application_id = a.id
JOIN personal_background pb ON a.id = pb.application_id
WHERE i.date_time >= NOW()
  AND i.status = 'scheduled'
ORDER BY i.date_time ASC;

-- View: Upcoming exams
CREATE OR REPLACE VIEW vw_upcoming_exams AS
SELECT 
    e.id AS exam_id,
    e.application_id,
    e.date_time,
    e.venue_address,
    e.room_number,
    e.exam_type,
    e.status,
    pb.first_name,
    pb.last_name,
    pb.contact_no,
    pb.email,
    a.status AS application_status
FROM exam_schedule e
JOIN applications a ON e.application_id = a.id
JOIN personal_background pb ON a.id = pb.application_id
WHERE e.date_time >= NOW()
  AND e.status = 'scheduled'
ORDER BY e.date_time ASC;

-- View: Application statistics
CREATE OR REPLACE VIEW vw_application_statistics AS
SELECT 
    COUNT(*) AS total_applications,
    COUNT(CASE WHEN status = 'DRAFT' THEN 1 END) AS draft_count,
    COUNT(CASE WHEN status = 'APPLIED' THEN 1 END) AS applied_count,
    COUNT(CASE WHEN status = 'INTERVIEW' THEN 1 END) AS interview_count,
    COUNT(CASE WHEN status = 'EXAM' THEN 1 END) AS exam_count,
    COUNT(CASE WHEN status = 'HIRED' THEN 1 END) AS hired_count,
    COUNT(CASE WHEN status = 'REJECTED' THEN 1 END) AS rejected_count,
    COUNT(CASE WHEN status = 'RECONSIDERED' THEN 1 END) AS reconsidered_count,
    COUNT(CASE WHEN applied_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY) THEN 1 END) AS applications_last_30_days,
    COUNT(CASE WHEN applied_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY) THEN 1 END) AS applications_last_7_days
FROM applications;

-- =====================================================
-- TRIGGERS FOR AUTO-LOGGING STATUS CHANGES
-- =====================================================

DELIMITER $$

CREATE TRIGGER track_application_status_changes
AFTER UPDATE ON applications
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO application_status_history (
            application_id,
            previous_status,
            new_status,
            notes
        ) VALUES (
            NEW.id,
            OLD.status,
            NEW.status,
            CONCAT('Status changed from ', OLD.status, ' to ', NEW.status)
        );
    END IF;
END$$

DELIMITER ;

-- =====================================================
-- INITIAL SEED DATA
-- =====================================================

-- Create default admin user
-- Password: admin123 (you need to hash this using bcrypt)
INSERT INTO users (username, email, password_hash, role, is_active)
VALUES (
    'admin',
    'admin@jamilasecurity.com',
    '$2b$10$YourHashedPasswordHere',
    'admin',
    TRUE
)
ON DUPLICATE KEY UPDATE username=username;

-- Create default HR user
-- Password: hr123 (you need to hash this using bcrypt)
INSERT INTO users (username, email, password_hash, role, is_active)
VALUES (
    'hr_user',
    'hr@jamilasecurity.com',
    '$2b$10$YourHashedPasswordHere',
    'hr',
    TRUE
)
ON DUPLICATE KEY UPDATE username=username;

-- =====================================================
-- COMMENTS FOR DOCUMENTATION
-- =====================================================

ALTER TABLE applications COMMENT = 'Main application tracking table';
ALTER TABLE personal_background COMMENT = 'Personal information with cascading Philippine address fields';
ALTER TABLE educational_background COMMENT = 'Educational history for all levels';
ALTER TABLE employment_background COMMENT = 'Employment history';
ALTER TABLE trainings COMMENT = 'Training and certification records';
ALTER TABLE job_references COMMENT = 'Character and job references';
ALTER TABLE certifications COMMENT = 'Application certification/signature';
ALTER TABLE interview_schedule COMMENT = 'Interview scheduling and tracking';
ALTER TABLE exam_schedule COMMENT = 'Exam scheduling and tracking';
ALTER TABLE activity_logs COMMENT = 'System activity audit trail';
ALTER TABLE application_status_history COMMENT = 'Application status change history';

-- =====================================================
-- END OF SCHEMA
-- =====================================================
