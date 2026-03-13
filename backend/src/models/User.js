import pool from '../config/database.js';
import { hashPassword } from '../utils/password.js';

// Create a new user
export function createUser(userData) {
  return new Promise(async (resolve, reject) => {
    const { name, email, password, role = 'student' } = userData;
    
    try {
      const hashedPassword = await hashPassword(password);
      const sql = `
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4)
        RETURNING id, name, email, role
      `;
      
      const result = await pool.query(sql, [name, email, hashedPassword, role]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Find user by email
export function findUserByEmail(email) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT * FROM users WHERE email = $1`;
    try {
      const result = await pool.query(sql, [email]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Find user by ID
export function findUserById(id) {
  return new Promise(async (resolve, reject) => {
    const sql = `SELECT id, name, email, avatar, role, bio, location, website, is_premium, created_at FROM users WHERE id = $1`;
    try {
      const result = await pool.query(sql, [id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Update user profile
export function updateUser(id, userData) {
  return new Promise(async (resolve, reject) => {
    const { name, avatar, bio, location, website } = userData;
    const sql = `
      UPDATE users 
      SET name = $1, avatar = $2, bio = $3, location = $4, website = $5, updated_at = CURRENT_TIMESTAMP
      WHERE id = $6
      RETURNING id, name, avatar, bio, location, website
    `;
    
    try {
      const result = await pool.query(sql, [name, avatar, bio, location, website, id]);
      resolve(result.rows[0]);
    } catch (err) {
      reject(err);
    }
  });
}

// Update user password
export function updateUserPassword(id, newPassword) {
  return new Promise(async (resolve, reject) => {
    try {
      const hashedPassword = await hashPassword(newPassword);
      const sql = `UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id`;
      const result = await pool.query(sql, [hashedPassword, id]);
      resolve({ success: true });
    } catch (err) {
      reject(err);
    }
  });
}

