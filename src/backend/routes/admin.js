const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken, isAdmin } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(verifyToken, isAdmin);

// Get all applicants with filtering
router.get('/applicants', async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT 
        a.id,
        a.status,
        a.applied_date,
        pb.first_name,
        pb.middle_name,
        pb.last_name,
        CONCAT(pb.first_name, ' ', IFNULL(pb.middle_name, ''), ' ', pb.last_name) as name,
        pb.email,
        pb.contact_no as phone,
        pb.age,
        CONCAT(pb.present_barangay, ', ', pb.present_city, ', ', pb.present_province) as address,
        pb.photo_url,
        i.date_time as interview_date,
        i.interview_type as interview_type,
        i.meeting_link,
        i.venue_address as interview_venue,
        e.date_time as exam_date,
        e.venue_address as exam_venue,
        e.room_number as exam_room,
        e.notes as exam_notes
      FROM applications a
      LEFT JOIN personal_background pb ON a.id = pb.application_id
      LEFT JOIN interview_schedule i ON a.id = i.application_id
      LEFT JOIN exam_schedule e ON a.id = e.application_id
      WHERE 1=1
    `;

    const params = [];

    if (status) {
      query += ' AND a.status = ?';
      params.push(status);
    }

    if (search) {
      query += ` AND (
        pb.first_name LIKE ? OR 
        pb.last_name LIKE ? OR 
        pb.email LIKE ? OR 
        a.id LIKE ?
      )`;
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    // Get total count
    const countQuery = query.replace(/SELECT.*FROM/, 'SELECT COUNT(*) as total FROM');
    const [countResult] = await db.query(countQuery, params);
    const total = countResult[0].total;

    // Add pagination
    query += ' ORDER BY a.applied_date DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [applicants] = await db.query(query, params);

    res.json({
      data: applicants.map(app => ({
        ...app,
        statusColor: getStatusColor(app.status),
        position: 'Security Guard',
        interviewSchedule: app.interview_type ? {
          type: app.interview_type,
          dateTime: app.interview_date,
          meetingLink: app.meeting_link,
          venueAddress: app.interview_venue
        } : null,
        examSchedule: app.exam_date ? {
          dateTime: app.exam_date,
          venueAddress: app.exam_venue,
          roomNumber: app.exam_room,
          notes: app.exam_notes
        } : null
      })),
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('Get applicants error:', error);
    res.status(500).json({ message: 'Failed to get applicants' });
  }
});

// Get applicant details
router.get('/applicants/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Get application
    const [applications] = await db.query(
      'SELECT * FROM applications WHERE id = ?',
      [id]
    );

    if (applications.length === 0) {
      return res.status(404).json({ message: 'Applicant not found' });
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

    const personalData = personal[0] || {};

    res.json({
      id: application.id,
      name: `${personalData.first_name || ''} ${personalData.middle_name || ''} ${personalData.last_name || ''}`.trim(),
      email: personalData.email || '',
      phone: personalData.contact_no || '',
      appliedDate: application.applied_date,
      status: application.status,
      statusColor: getStatusColor(application.status),
      age: personalData.age,
      address: `${personalData.present_barangay || ''}, ${personalData.present_city || ''}, ${personalData.present_province || ''}`.replace(/^[, ]+|[, ]+$/g, ''),
      position: 'Security Guard',
      personalBackground: personalData,
      educationalBackground: educational,
      employmentBackground: employment,
      trainings: trainings,
      references: references,
      certification: certification[0] || null,
      interviewSchedule: interviewSchedule[0] || null,
      examSchedule: examSchedule[0] || null
    });
  } catch (error) {
    console.error('Get applicant details error:', error);
    res.status(500).json({ message: 'Failed to get applicant details' });
  }
});

// Update applicant status
router.put('/applicants/:id/status', async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { status } = req.body;

    await connection.query(
      'UPDATE applications SET status = ? WHERE id = ?',
      [status, id]
    );

    // Log activity
    await connection.query(
      `INSERT INTO activity_logs (application_id, user_id, type, action, message)
       VALUES (?, ?, ?, ?, ?)`,
      [id, req.user.id, 'status', 'status_change', `Status changed to ${status}`]
    );

    await connection.commit();

    res.json({ message: 'Status updated successfully', status });
  } catch (error) {
    await connection.rollback();
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Failed to update status' });
  } finally {
    connection.release();
  }
});

// Schedule interview
router.post('/applicants/:id/schedule-interview', async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { type, dateTime, meetingLink, venueAddress } = req.body;

    // Check if schedule exists
    const [existing] = await connection.query(
      'SELECT * FROM interview_schedule WHERE application_id = ?',
      [id]
    );

    if (existing.length > 0) {
      // Update existing schedule
      await connection.query(
        `UPDATE interview_schedule SET 
          type = ?, date_time = ?, meeting_link = ?, venue_address = ?
          WHERE application_id = ?`,
        [type, dateTime, meetingLink, venueAddress, id]
      );
    } else {
      // Insert new schedule
      await connection.query(
        `INSERT INTO interview_schedule (application_id, type, date_time, meeting_link, venue_address)
         VALUES (?, ?, ?, ?, ?)`,
        [id, type, dateTime, meetingLink, venueAddress]
      );
    }

    // Update application status to INTERVIEW
    await connection.query(
      'UPDATE applications SET status = ? WHERE id = ?',
      ['INTERVIEW', id]
    );

    // Log activity
    await connection.query(
      `INSERT INTO activity_logs (application_id, user_id, type, action, message)
       VALUES (?, ?, ?, ?, ?)`,
      [id, req.user.id, 'interview', 'interview_scheduled', `Interview scheduled for ${dateTime}`]
    );

    await connection.commit();

    res.json({ message: 'Interview scheduled successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Schedule interview error:', error);
    res.status(500).json({ message: 'Failed to schedule interview' });
  } finally {
    connection.release();
  }
});

// Schedule exam
router.post('/applicants/:id/schedule-exam', async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { dateTime, venueAddress, roomNumber, notes } = req.body;

    // Check if schedule exists
    const [existing] = await connection.query(
      'SELECT * FROM exam_schedule WHERE application_id = ?',
      [id]
    );

    if (existing.length > 0) {
      // Update existing schedule
      await connection.query(
        `UPDATE exam_schedule SET 
          date_time = ?, venue_address = ?, room_number = ?, notes = ?
          WHERE application_id = ?`,
        [dateTime, venueAddress, roomNumber, notes, id]
      );
    } else {
      // Insert new schedule
      await connection.query(
        `INSERT INTO exam_schedule (application_id, date_time, venue_address, room_number, notes)
         VALUES (?, ?, ?, ?, ?)`,
        [id, dateTime, venueAddress, roomNumber, notes]
      );
    }

    // Update application status to EXAM
    await connection.query(
      'UPDATE applications SET status = ? WHERE id = ?',
      ['EXAM', id]
    );

    // Log activity
    await connection.query(
      `INSERT INTO activity_logs (application_id, user_id, type, action, message)
       VALUES (?, ?, ?, ?, ?)`,
      [id, req.user.id, 'exam', 'exam_scheduled', `Exam scheduled for ${dateTime}`]
    );

    await connection.commit();

    res.json({ message: 'Exam scheduled successfully' });
  } catch (error) {
    await connection.rollback();
    console.error('Schedule exam error:', error);
    res.status(500).json({ message: 'Failed to schedule exam' });
  } finally {
    connection.release();
  }
});

// Get dashboard statistics
router.get('/dashboard/stats', async (req, res) => {
  try {
    const [stats] = await db.query(`
      SELECT 
        COUNT(*) as totalApplicants,
        SUM(CASE WHEN status = 'APPLIED' THEN 1 ELSE 0 END) as applied,
        SUM(CASE WHEN status = 'INTERVIEW' THEN 1 ELSE 0 END) as interview,
        SUM(CASE WHEN status = 'EXAM' THEN 1 ELSE 0 END) as exam,
        SUM(CASE WHEN status = 'HIRED' THEN 1 ELSE 0 END) as hired,
        SUM(CASE WHEN status = 'REJECTED' THEN 1 ELSE 0 END) as rejected,
        SUM(CASE WHEN status = 'RECONSIDERED' THEN 1 ELSE 0 END) as reconsidered
      FROM applications
    `);

    res.json(stats[0]);
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ message: 'Failed to get dashboard statistics' });
  }
});

// Get recent activities
router.get('/dashboard/activities', async (req, res) => {
  try {
    const [activities] = await db.query(`
      SELECT 
        al.id,
        al.type,
        al.message,
        al.created_at as timestamp,
        a.id as applicantId,
        CONCAT(pb.first_name, ' ', pb.last_name) as applicantName
      FROM activity_logs al
      JOIN applications a ON al.application_id = a.id
      LEFT JOIN personal_background pb ON a.id = pb.application_id
      ORDER BY al.created_at DESC
      LIMIT 10
    `);

    res.json(activities);
  } catch (error) {
    console.error('Get recent activities error:', error);
    res.status(500).json({ message: 'Failed to get recent activities' });
  }
});

// Helper function
function getStatusColor(status) {
  const colors = {
    'APPLIED': 'bg-blue-50 text-blue-700 border-blue-200',
    'INTERVIEW': 'bg-purple-50 text-purple-700 border-purple-200',
    'EXAM': 'bg-orange-50 text-orange-700 border-orange-200',
    'HIRED': 'bg-green-50 text-green-700 border-green-200',
    'REJECTED': 'bg-red-50 text-red-700 border-red-200',
    'RECONSIDERED': 'bg-yellow-50 text-yellow-700 border-yellow-200'
  };
  return colors[status] || 'bg-gray-50 text-gray-700 border-gray-200';
}

module.exports = router;