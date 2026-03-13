import pool from '../config/database.js';

// Create a new lesson
export function createLesson(lessonData) {
  return new Promise(async (resolve, reject) => {
    const { course_id, title, description, video_url, duration, order, is_free = 0 } = lessonData;
    
    const sql = `
      INSERT INTO lessons (course_id, title, description, video_url, duration, "order", is_free)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    
    try {
      const result = await pool.query(sql, [course_id, title, description, video_url, duration, order, is_free]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get lessons by course
export function getLessonsByCourse(courseId) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT * FROM lessons WHERE course_id = $1 ORDER BY "order" ASC
    `;
    try {
      const result = await pool.query(sql, [courseId]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Get lesson by ID
export function getLessonById(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT * FROM lessons WHERE id = $1`;
    try {
      const result = await pool.query(sql, [id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Update lesson
export function updateLesson(id, lessonData) {
  return new Promise(async (resolve, reject) => {
    const { title, description, video_url, duration, order, is_free } = lessonData;
    
    const sql = `
      UPDATE lessons 
      SET title = $1, description = $2, video_url = $3, duration = $4, "order" = $5, is_free = $6
      WHERE id = $7
      RETURNING *
    `;
    
    try {
      const result = await pool.query(sql, [title, description, video_url, duration, order, is_free, id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Delete lesson
export function deleteLesson(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `DELETE FROM lessons WHERE id = $1`;
    try {
      await pool.query(sql, [id]);
      resolve({ success: true });
    } catch (err) {
      reject(err);
    }
  });
}

