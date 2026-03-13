import pool from '../config/database.js';

// Create enrollment
export function createEnrollment(enrollmentData) {
  return new Promise(async (resolve, reject) => {
    const { user_id, course_id } = enrollmentData;
    
    const sql = `
      INSERT INTO enrollments (user_id, course_id)
      VALUES ($1, $2)
      RETURNING *
    `;
    
    try {
      const result = await pool.query(sql, [user_id, course_id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get user enrollments
export function getUserEnrollments(userId) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT e.*, c.title, c.thumbnail, c.price, c.duration, c.lessons_count, u.name as instructor_name
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE e.user_id = $1
      ORDER BY e.enrolled_at DESC
    `;
    try {
      const result = await pool.query(sql, [userId]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Check if user is enrolled
export function isEnrolled(userId, courseId) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT * FROM enrollments WHERE user_id = $1 AND course_id = $2`;
    try {
      const result = await pool.query(sql, [userId, courseId]);
      resolve(result.rows.length > 0);
    } catch (err) {
      reject(err);
    }
  });
}

// Get enrollment by ID
export function getEnrollmentById(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT * FROM enrollments WHERE id = $1`;
    try {
      const result = await pool.query(sql, [id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Complete enrollment
export function completeEnrollment(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `UPDATE enrollments SET completed_at = CURRENT_TIMESTAMP WHERE id = $1`;
    try {
      await pool.query(sql, [id]);
      resolve({ success: true });
    } catch (err) {
      reject(err);
    }
  });
}

// Delete enrollment
export function deleteEnrollment(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `DELETE FROM enrollments WHERE id = $1`;
    try {
      await pool.query(sql, [id]);
      resolve({ success: true });
    } catch (err) {
      reject(err);
    }
  });
}

