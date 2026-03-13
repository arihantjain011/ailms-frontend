import pool from '../config/database.js';

// Add to wishlist
export function addToWishlist(wishlistData) {
  return new Promise(async (resolve, reject) => {
    const { user_id, course_id } = wishlistData;
    
    const sql = `
      INSERT INTO wishlist (user_id, course_id)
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

// Get user wishlist
export function getUserWishlist(userId) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT w.*, c.title, c.thumbnail, c.price, c.rating, c.reviews_count, c.duration, c.lessons_count, u.name as instructor_name
      FROM wishlist w
      JOIN courses c ON w.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE w.user_id = $1
      ORDER BY w.added_at DESC
    `;
    try {
      const result = await pool.query(sql, [userId]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Check if course is in wishlist
export function isInWishlist(userId, courseId) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT * FROM wishlist WHERE user_id = $1 AND course_id = $2`;
    try {
      const result = await pool.query(sql, [userId, courseId]);
      resolve(result.rows.length > 0);
    } catch (err) {
      reject(err);
    }
  });
}

// Remove from wishlist
export function removeFromWishlist(userId, courseId) {
  return new Promise(async (resolve, reject) => {
    const sql = `DELETE FROM wishlist WHERE user_id = $1 AND course_id = $2`;
    try {
      await pool.query(sql, [userId, courseId]);
      resolve({ success: true });
    } catch (err) {
      reject(err);
    }
  });
}

