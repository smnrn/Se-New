const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const db = require('../config/database');
const { verifyToken } = require('../middleware/auth');
const dataPipeline = require('../utils/dataPipeline');

// Configure multer for photo uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/photos/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'photo-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files (jpeg, jpg, png) are allowed'));
  }
});

// Create new application
router.post('/', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const applicationId = 'APP' + Date.now().toString().slice(-8);
    
    await connection.query(
      'INSERT INTO applications (id, user_id, status, applied_date) VALUES (?, ?, ?, NOW())',
      [applicationId, req.user.id, 'DRAFT']
    );

    await connection.commit();
    
    res.status(201).json({
      id: applicationId,
      status: 'DRAFT',
      createdAt: new Date()
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create application error:', error);
    res.status(500).json({ message: 'Failed to create application' });
  } finally {
    connection.release();
  }
});

// Get application by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Get application
    const [applications] = await db.query(
      'SELECT * FROM applications WHERE id = ?',
      [id]
    );

    if (applications.length === 0) {
      return res.status(404).json({ message: 'Application not found' });
    }

    const application = applications[0];

    // Get personal background
    const [personal] = await db.query(
      'SELECT * FROM personal_background WHERE application_id = ?',
      [id]
    );

    // Get educational background
    const [educational] = await db.query(
      'SELECT * FROM educational_background WHERE application_id = ?',
      [id]
    );

    // Get employment background
    const [employment] = await db.query(
      'SELECT * FROM employment_background WHERE application_id = ?',
      [id]
    );

    // Get trainings
    const [trainings] = await db.query(
      'SELECT * FROM trainings WHERE application_id = ?',
      [id]
    );

    // Get references
    const [references] = await db.query(
      'SELECT * FROM job_references WHERE application_id = ?',
      [id]
    );

    // Get certification
    const [certification] = await db.query(
      'SELECT * FROM certifications WHERE application_id = ?',
      [id]
    );

    // Get interview schedule
    const [interviewSchedule] = await db.query(
      'SELECT * FROM interview_schedule WHERE application_id = ?',
      [id]
    );

    // Get exam schedule
    const [examSchedule] = await db.query(
      'SELECT * FROM exam_schedule WHERE application_id = ?',
      [id]
    );

    res.json({
      ...application,
      personalBackground: personal[0] || null,
      educationalBackground: educational,
      employmentBackground: employment,
      trainings: trainings,
      references: references,
      certification: certification[0] || null,
      interviewSchedule: interviewSchedule[0] || null,
      examSchedule: examSchedule[0] || null
    });
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({ message: 'Failed to get application' });
  }
});

// Update personal background
router.put('/:id/personal', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const rawData = req.body;
    
    const cleanedData = dataPipeline.cleanPersonalInfo(rawData);

    const [existing] = await connection.query(
      'SELECT * FROM personal_background WHERE application_id = ?',
      [id]
    );

    if (existing.length > 0) {
      await connection.query(
        `UPDATE personal_background SET 
          first_name = ?, middle_name = ?, last_name = ?, suffix = ?, age = ?, birth_place = ?,
          gender = ?, birth_date = ?, citizenship = ?, civil_status = ?,
          present_province = ?, present_city = ?, present_barangay = ?, present_street_address = ?,
          permanent_province = ?, permanent_city = ?, permanent_barangay = ?, permanent_street_address = ?,
          contact_no = ?, height = ?, weight = ?, email = ?, religion = ?, facebook_name = ?, 
          dialects = ?, skills = ?, sss_no = ?, philhealth_no = ?, tin_no = ?, pagibig_no = ?
          WHERE application_id = ?`,
        [
          cleanedData.firstName, cleanedData.middleName, cleanedData.lastName, rawData.suffix || null,
          cleanedData.age, cleanedData.birthPlace, cleanedData.gender, cleanedData.birthdate, 
          cleanedData.citizenship, cleanedData.civilStatus,
          rawData.presentProvince, rawData.presentCity, rawData.presentBarangay, rawData.presentStreetAddress || null,
          rawData.permanentProvince, rawData.permanentCity, rawData.permanentBarangay, rawData.permanentStreetAddress || null,
          cleanedData.contactNo, cleanedData.height, cleanedData.weight, cleanedData.email, 
          rawData.religion || null, cleanedData.facebookName, rawData.dialects || null, rawData.skills || null,
          cleanedData.sssNo, cleanedData.philhealthNo || null, cleanedData.tinNo || null, cleanedData.pagibigNo || null,
          id
        ]
      );
    } else {
      await connection.query(
        `INSERT INTO personal_background (
          application_id, first_name, middle_name, last_name, suffix, age, birth_place,
          gender, birth_date, citizenship, civil_status,
          present_province, present_city, present_barangay, present_street_address,
          permanent_province, permanent_city, permanent_barangay, permanent_street_address,
          contact_no, height, weight, email, religion, facebook_name, dialects, skills,
          sss_no, philhealth_no, tin_no, pagibig_no
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id, cleanedData.firstName, cleanedData.middleName, cleanedData.lastName, rawData.suffix || null,
          cleanedData.age, cleanedData.birthPlace, cleanedData.gender, cleanedData.birthdate, 
          cleanedData.citizenship, cleanedData.civilStatus,
          rawData.presentProvince, rawData.presentCity, rawData.presentBarangay, rawData.presentStreetAddress || null,
          rawData.permanentProvince, rawData.permanentCity, rawData.permanentBarangay, rawData.permanentStreetAddress || null,
          cleanedData.contactNo, cleanedData.height, cleanedData.weight, cleanedData.email, 
          rawData.religion || null, cleanedData.facebookName, rawData.dialects || null, rawData.skills || null,
          cleanedData.sssNo, cleanedData.philhealthNo || null, cleanedData.tinNo || null, cleanedData.pagibigNo || null
        ]
      );
    }

    await connection.commit();
    res.json({ message: 'Personal background updated successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Update personal background error:', error);
    res.status(500).json({ message: 'Failed to update personal background' });
  } finally {
    connection.release();
  }
});

// Update educational background
router.put('/:id/educational', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const data = req.body;

    // Delete existing records
    await connection.query('DELETE FROM educational_background WHERE application_id = ?', [id]);

    // Insert new records for each level
    const levels = ['elementary', 'highSchool', 'college', 'vocational'];
    
    for (const level of levels) {
      if (data[level] && data[level].schoolName) {
        await connection.query(
          `INSERT INTO educational_background (
            application_id, level, school_name, school_address, from_year, to_year, highest_grade
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            id,
            level === 'highSchool' ? 'highschool' : level,
            data[level].schoolName,
            data[level].schoolAddress,
            data[level].fromYear,
            data[level].toYear,
            data[level].highestGrade
          ]
        );
      }
    }

    await connection.commit();
    res.json({ message: 'Educational background updated successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Update educational background error:', error);
    res.status(500).json({ message: 'Failed to update educational background' });
  } finally {
    connection.release();
  }
});

// Update employment background
router.put('/:id/employment', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { employments } = req.body;

    // Delete existing records
    await connection.query('DELETE FROM employment_background WHERE application_id = ?', [id]);

    // Insert new records
    if (employments && employments.length > 0) {
      for (const emp of employments) {
        await connection.query(
          `INSERT INTO employment_background (
            application_id, company, position, address, from_date, to_date,
            contact_person, contact_number, detachment_name, reason_for_leaving
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            id, emp.company, emp.position, emp.address, emp.fromDate, emp.toDate,
            emp.contactPerson, emp.contactNumber, emp.detachmentName, emp.reasonForLeaving
          ]
        );
      }
    }

    await connection.commit();
    res.json({ message: 'Employment background updated successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Update employment background error:', error);
    res.status(500).json({ message: 'Failed to update employment background' });
  } finally {
    connection.release();
  }
});

// Update trainings and references
router.put('/:id/trainings', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { trainings, references } = req.body;

    // Delete existing records
    await connection.query('DELETE FROM trainings WHERE application_id = ?', [id]);
    await connection.query('DELETE FROM job_references WHERE application_id = ?', [id]);

    // Insert trainings
    if (trainings && trainings.length > 0) {
      for (const training of trainings) {
        await connection.query(
          `INSERT INTO trainings (application_id, title, institution, date, duration)
           VALUES (?, ?, ?, ?, ?)`,
          [id, training.title, training.institution, training.date, training.duration]
        );
      }
    }

    // Insert references
    if (references && references.length > 0) {
      for (const ref of references) {
        await connection.query(
          `INSERT INTO job_references (application_id, name, position, company, contact_no)
           VALUES (?, ?, ?, ?, ?)`,
          [id, ref.name, ref.position, ref.company, ref.contactNo]
        );
      }
    }

    await connection.commit();
    res.json({ message: 'Trainings and references updated successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Update trainings/references error:', error);
    res.status(500).json({ message: 'Failed to update trainings and references' });
  } finally {
    connection.release();
  }
});

// Update certification
router.put('/:id/certification', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { certified, printedName } = req.body;

    // Check if record exists
    const [existing] = await connection.query(
      'SELECT * FROM certifications WHERE application_id = ?',
      [id]
    );

    if (existing.length > 0) {
      await connection.query(
        'UPDATE certifications SET certified = ?, printed_name = ? WHERE application_id = ?',
        [certified, printedName, id]
      );
    } else {
      await connection.query(
        'INSERT INTO certifications (application_id, certified, printed_name) VALUES (?, ?, ?)',
        [id, certified, printedName]
      );
    }

    await connection.commit();
    res.json({ message: 'Certification updated successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Update certification error:', error);
    res.status(500).json({ message: 'Failed to update certification' });
  } finally {
    connection.release();
  }
});

// Upload photo
router.post('/:id/photo', verifyToken, upload.single('photo'), async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: 'No photo uploaded' });
    }

    const photoUrl = `/uploads/photos/${req.file.filename}`;

    // Update personal background with photo URL
    await db.query(
      'UPDATE personal_background SET photo_url = ? WHERE application_id = ?',
      [photoUrl, id]
    );

    res.json({ 
      message: 'Photo uploaded successfully',
      photoUrl 
    });
  } catch (error) {
    console.error('Upload photo error:', error);
    res.status(500).json({ message: 'Failed to upload photo' });
  }
});

// Submit application
router.post('/:id/submit', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;

    // Get personal background for username/password generation
    const [personal] = await connection.query(
      'SELECT first_name, middle_name, last_name, birth_date, email FROM personal_background WHERE application_id = ?',
      [id]
    );

    if (personal.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: 'Please complete personal background first' });
    }

    const { first_name, middle_name, last_name, birth_date, email } = personal[0];

    // Generate username: FirstLetter(uppercase) + MiddleInitial(uppercase) + Lastname
    const firstLetter = first_name.charAt(0).toUpperCase();
    const middleInitial = middle_name ? middle_name.charAt(0).toUpperCase() : '';
    const baseUsername = `${firstLetter}${middleInitial}${last_name}`;

    // Check for duplicate username and add incremental number
    let username = baseUsername;
    let counter = 0;
    let usernameExists = true;

    while (usernameExists) {
      const [existingUsers] = await connection.query(
        'SELECT id FROM users WHERE username = ?',
        [counter === 0 ? baseUsername : `${baseUsername}${counter}`]
      );

      if (existingUsers.length === 0) {
        username = counter === 0 ? baseUsername : `${baseUsername}${counter}`;
        usernameExists = false;
      } else {
        counter++;
      }
    }

    // Generate password from birthday: mmddyyyy
    const birthDate = new Date(birth_date);
    const month = String(birthDate.getMonth() + 1).padStart(2, '0');
    const day = String(birthDate.getDate()).padStart(2, '0');
    const year = birthDate.getFullYear();
    const generatedPassword = `${month}${day}${year}`;

    // Hash the password
    const bcrypt = require('bcrypt');
    const passwordHash = await bcrypt.hash(generatedPassword, 10);

    // Create user account
    const userId = 'USER' + Date.now().toString().slice(-8);
    await connection.query(
      `INSERT INTO users (id, username, email, password_hash, role, created_at)
       VALUES (?, ?, ?, ?, 'applicant', NOW())`,
      [userId, username, email || `${username}@temp.com`, passwordHash]
    );

    // Link user to application
    await connection.query(
      'UPDATE applications SET user_id = ?, status = ?, applied_date = NOW() WHERE id = ?',
      [userId, 'APPLIED', id]
    );

    // Log activity
    await connection.query(
      `INSERT INTO activity_logs (application_id, user_id, type, action, message)
       VALUES (?, ?, ?, ?, ?)`,
      [id, userId, 'application', 'application_submitted', 'Application submitted for review']
    );

    await connection.commit();

    res.json({ 
      message: 'Application submitted successfully', 
      status: 'APPLIED',
      credentials: {
        username: username,
        password: generatedPassword
      }
    });
  } catch (error) {
    await connection.rollback();
    console.error('Submit application error:', error);
    res.status(500).json({ message: 'Failed to submit application' });
  } finally {
    connection.release();
  }
});

module.exports = router;