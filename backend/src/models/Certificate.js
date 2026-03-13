import pool from '../config/database.js';

// Generate unique certificate number
function generateCertificateNumber() {
  return 'CERT-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
}

// Create certificate
export function createCertificate(certificateData) {
  return new Promise(async (resolve, reject) => {
    const { user_id, course_id } = certificateData;
    const certificate_number = generateCertificateNumber();
    
    const sql = `
      INSERT INTO certificates (user_id, course_id, certificate_number)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    
    try {
      const result = await pool.query(sql, [user_id, course_id, certificate_number]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get user certificates
export function getUserCertificates(userId) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT cert.*, c.title as course_title, c.thumbnail as course_thumbnail, u.name as instructor_name
      FROM certificates cert
      JOIN courses c ON cert.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE cert.user_id = $1
      ORDER BY cert.issued_at DESC
    `;
    try {
      const result = await pool.query(sql, [userId]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Get certificate by ID
export function getCertificateById(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT cert.*, c.title as course_title, c.thumbnail as course_thumbnail, u.name as instructor_name
      FROM certificates cert
      JOIN courses c ON cert.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE cert.id = $1
    `;
    try {
      const result = await pool.query(sql, [id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get certificate by number
export function getCertificateByNumber(certificateNumber) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT cert.*, c.title as course_title, c.thumbnail as course_thumbnail, u.name as instructor_name, user.name as user_name
      FROM certificates cert
      JOIN courses c ON cert.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      JOIN users user ON cert.user_id = user.id
      WHERE cert.certificate_number = $1
    `;
    try {
      const result = await pool.query(sql, [certificateNumber]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Check if user has certificate for course
export function hasCertificate(userId, courseId) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT * FROM certificates WHERE user_id = $1 AND course_id = $2`;
    try {
      const result = await pool.query(sql, [userId, courseId]);
      resolve(result.rows.length > 0);
    } catch (err) {
      reject(err);
    }
  });
}

