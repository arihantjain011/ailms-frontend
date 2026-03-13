import pool from '../config/database.js';

// Create a new course
export function createCourse(courseData) {
  return new Promise(async (resolve, reject) => {
    const {
      title, description, instructor_id, price, thumbnail,
      category, level, duration, lessons_count, is_published = 0
    } = courseData;
    
    const sql = `
      INSERT INTO courses (title, description, instructor_id, price, thumbnail, category, level, duration, lessons_count, is_published)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `;
    
    try {
      const result = await pool.query(sql, [title, description, instructor_id, price, thumbnail, category, level, duration, lessons_count, is_published]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get all courses (published)
export function getAllCourses() {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT c.*, u.name as instructor_name, u.avatar as instructor_avatar
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE c.is_published = 1
      ORDER BY c.created_at DESC
    `;
    try {
      const result = await pool.query(sql);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Get course by ID
export function getCourseById(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT c.*, u.name as instructor_name, u.avatar as instructor_avatar, u.bio as instructor_bio
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE c.id = $1
    `;
    try {
      const result = await pool.query(sql, [id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Get featured courses
export function getFeaturedCourses(limit = 6) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT c.*, u.name as instructor_name, u.avatar as instructor_avatar
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE c.is_published = 1
      ORDER BY c.rating DESC, c.reviews_count DESC
      LIMIT $1
    `;
    try {
      const result = await pool.query(sql, [limit]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Search courses
export function searchCourses(query) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT c.*, u.name as instructor_name, u.avatar as instructor_avatar
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE c.is_published = 1 AND (c.title LIKE $1 OR c.description LIKE $1 OR c.category LIKE $1)
      ORDER BY c.rating DESC
    `;
    const searchTerm = `%${query}%`;
    try {
      const result = await pool.query(sql, [searchTerm]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Get courses by category
export function getCoursesByCategory(category) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT c.*, u.name as instructor_name, u.avatar as instructor_avatar
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE c.is_published = 1 AND c.category = $1
      ORDER BY c.rating DESC
    `;
    try {
      const result = await pool.query(sql, [category]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Get instructor courses
export function getInstructorCourses(instructorId) {
  return new Promise(async (resolve, reject) => {
    const sql = `
      SELECT * FROM courses WHERE instructor_id = $1 ORDER BY created_at DESC
    `;
    try {
      const result = await pool.query(sql, [instructorId]);
      resolve(result.rows);
    } catch (err) {
      reject(err);
    }
  });
}

// Update course
export function updateCourse(id, courseData) {
  return new Promise(async (resolve, reject) => {
    const {
      title, description, price, thumbnail, category, level, duration, lessons_count, is_published
    } = courseData;
    
    const sql = `
      UPDATE courses 
      SET title = $1, description = $2, price = $3, thumbnail = $4, category = $5, level = $6, duration = $7, lessons_count = $8, is_published = $9, updated_at = CURRENT_TIMESTAMP
      WHERE id = $10
      RETURNING *
    `;
    
    try {
      const result = await pool.query(sql, [title, description, price, thumbnail, category, level, duration, lessons_count, is_published, id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Delete course
export function deleteCourse(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `DELETE FROM courses WHERE id = $1`;
    try {
      await pool.query(sql, [id]);
      resolve({ success: true });
    } catch (err) {
      reject(err);
    }
  });
}

