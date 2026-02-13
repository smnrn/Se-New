const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken, isApplicant } = require('../middleware/auth');

// Get applicant's own application
router.get('/application', verifyToken, async (req, res) => {
  try {
    // Get application for the logged-in user
    const [applications] = await db.query(
      'SELECT * FROM applications WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [req.user.id]
    );

    if (applications.length === 0) {
      return res.status(404).json({ message: 'No application found' });
    }

    const application = applications[0];
    const id = application.id;

    // Get personal background
    const [personal] = await db.query(
      'SELECT * FROM personal_background WHERE application_id = ?',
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
      position: 'Security Guard',
      interviewDate: interviewSchedule[0]?.date_time || null,
      examDate: examSchedule[0]?.date_time || null,
      interviewSchedule: interviewSchedule[0] ? {
        type: interviewSchedule[0].type,
        dateTime: interviewSchedule[0].date_time,
        meetingLink: interviewSchedule[0].meeting_link,
        venueAddress: interviewSchedule[0].venue_address
      } : null,
      examSchedule: examSchedule[0] ? {
        dateTime: examSchedule[0].date_time,
        venueAddress: examSchedule[0].venue_address,
        roomNumber: examSchedule[0].room_number,
        notes: examSchedule[0].notes
      } : null
    });
  } catch (error) {
    console.error('Get my application error:', error);
    res.status(500).json({ message: 'Failed to get application' });
  }
});

// Request reconsideration
router.post('/application/:id/reconsideration', verifyToken, async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;

    // Verify the application belongs to the user
    const [applications] = await connection.query(
      'SELECT * FROM applications WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (applications.length === 0) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Update status to RECONSIDERED
    await connection.query(
      'UPDATE applications SET status = ? WHERE id = ?',
      ['RECONSIDERED', id]
    );

    // Log activity
    await connection.query(
      `INSERT INTO activity_logs (application_id, user_id, type, action, message)
       VALUES (?, ?, ?, ?, ?)`,
      [id, req.user.id, 'reconsideration', 'reconsideration_requested', 'Reconsideration requested by applicant']
    );

    await connection.commit();

    res.json({ 
      message: 'Reconsideration request submitted successfully',
      status: 'RECONSIDERED'
    });
  } catch (error) {
    await connection.rollback();
    console.error('Request reconsideration error:', error);
    res.status(500).json({ message: 'Failed to request reconsideration' });
  } finally {
    connection.release();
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