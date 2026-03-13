import pool from '../config/database.js';

// Update or create progress (upsert)
export function updateProgress(progressData) {
  return new Promise(async (resolve, reject) => {
    const { user_id, lesson_id, completed = false, watched_seconds = 0 } = progressData;
    
    // PostgreSQL UPSERT using ON CONFLICT
    const sql = `
      INSERT INTO progress (user_id, lesson_id, completed, watched_seconds, completed_at)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT(user_id, lesson_id) DO UPDATE SET
        completed = EXCLUDED.completed,
        watched_seconds = EXCLUDED.watched_seconds,
        completed_at = CASE WHEN EXCLUDED.completed = 1 THEN CURRENT_TIMESTAMP ELSE progress.completed_at END
      RETURNING *
    `;
    
    try {
      const result = await pool.query(sql, [user_id, lesson_id, completed ? 1 : 0, watched_seconds, completed ? new Date() : null]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get progress for a course
export function getCourseProgress(userId, courseId) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT p.*, l.title, l.course_id
      FROM progress p
      JOIN lessons l ON p.lesson_id = l.id
      WHERE p.user_id = $1 AND l.course_id = $2
      ORDER BY l."order" ASC
    `;
    try {
      const result = await pool.query(sql, [userId, courseId]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Get lesson progress
export function getLessonProgress(userId, lessonId) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT * FROM progress WHERE user_id = $1 AND lesson_id = $2`;
    try {
      const result = await pool.query(sql, [userId, lessonId]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get completed lessons count for a course
export function getCompletedLessonsCount(userId, courseId) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT COUNT(*) as count
      FROM progress p
      JOIN lessons l ON p.lesson_id = l.id
      WHERE p.user_id = $1 AND l.course_id = $2 AND p.completed = 1
    `;
    try {
      const result = await pool.query(sql, [userId, courseId]);
      resolve(parseInt(result.rows[0].count));
    } catch (err) {
      reject(err);
    }
  });
}

