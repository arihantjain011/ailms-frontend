/**
 * Data Migration Script: SQLite to PostgreSQL
 * 
 * This script migrates all data from SQLite database to PostgreSQL.
 * Run this after setting up PostgreSQL and creating the schema.
 * 
 * Usage: npm run migrate
 */

import sqlite3 from 'sqlite3';
import pg from 'pg';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// SQLite database path
const sqliteDbPath = join(__dirname, '../database.sqlite');

// PostgreSQL connection
const { Pool } = pg;

const pool = new Pool({
  user: process.env.PG_USER || 'postgres',
  host: process.env.PG_HOST || 'localhost',
  database: process.env.PG_DATABASE || 'Student',
  password: process.env.PG_PASSWORD || 'Arih@1234',
  port: process.env.PG_PORT || 5432,
});

// Initialize SQLite
const sqliteDb = new sqlite3.Database(sqliteDbPath);

// Helper function to promisify sqlite queries
function sqlQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    sqliteDb.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function sqlRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    sqliteDb.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

// Migrate users
async function migrateUsers() {
  console.log('Migrating users...');
  const users = await sqlQuery('SELECT * FROM users');
  
  for (const user of users) {
    await pool.query(
      `INSERT INTO users (id, name, email, password, avatar, role, bio, location, website, is_premium, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       ON CONFLICT (id) DO NOTHING`,
      [user.id, user.name, user.email, user.password, user.avatar, user.role, user.bio, user.location, user.website, user.is_premium, user.created_at, user.updated_at]
    );
  }
  console.log(`Migrated ${users.length} users`);
}

// Migrate courses
async function migrateCourses() {
  console.log('Migrating courses...');
  const courses = await sqlQuery('SELECT * FROM courses');
  
  for (const course of courses) {
    await pool.query(
      `INSERT INTO courses (id, title, description, instructor_id, price, thumbnail, category, level, duration, lessons_count, rating, reviews_count, is_published, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
       ON CONFLICT (id) DO NOTHING`,
      [course.id, course.title, course.description, course.instructor_id, course.price, course.thumbnail, course.category, course.level, course.duration, course.lessons_count, course.rating, course.reviews_count, course.is_published, course.created_at, course.updated_at]
    );
  }
  console.log(`Migrated ${courses.length} courses`);
}

// Migrate lessons
async function migrateLessons() {
  console.log('Migrating lessons...');
  const lessons = await sqlQuery('SELECT * FROM lessons');
  
  for (const lesson of lessons) {
    await pool.query(
      `INSERT INTO lessons (id, course_id, title, description, video_url, duration, "order", is_free, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO NOTHING`,
      [lesson.id, lesson.course_id, lesson.title, lesson.description, lesson.video_url, lesson.duration, lesson.order, lesson.is_free, lesson.created_at]
    );
  }
  console.log(`Migrated ${lessons.length} lessons`);
}

// Migrate enrollments
async function migrateEnrollments() {
  console.log('Migrating enrollments...');
  const enrollments = await sqlQuery('SELECT * FROM enrollments');
  
  for (const enrollment of enrollments) {
    await pool.query(
      `INSERT INTO enrollments (id, user_id, course_id, enrolled_at, completed_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`,
      [enrollment.id, enrollment.user_id, enrollment.course_id, enrollment.enrolled_at, enrollment.completed_at]
    );
  }
  console.log(`Migrated ${enrollments.length} enrollments`);
}

// Migrate progress
async function migrateProgress() {
  console.log('Migrating progress...');
  const progress = await sqlQuery('SELECT * FROM progress');
  
  for (const p of progress) {
    await pool.query(
      `INSERT INTO progress (id, user_id, lesson_id, completed, watched_seconds, completed_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO NOTHING`,
      [p.id, p.user_id, p.lesson_id, p.completed, p.watched_seconds, p.completed_at]
    );
  }
  console.log(`Migrated ${progress.length} progress records`);
}

// Migrate certificates
async function migrateCertificates() {
  console.log('Migrating certificates...');
  const certificates = await sqlQuery('SELECT * FROM certificates');
  
  for (const cert of certificates) {
    await pool.query(
      `INSERT INTO certificates (id, user_id, course_id, certificate_number, issued_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`,
      [cert.id, cert.user_id, cert.course_id, cert.certificate_number, cert.issued_at]
    );
  }
  console.log(`Migrated ${certificates.length} certificates`);
}

// Migrate wishlist
async function migrateWishlist() {
  console.log('Migrating wishlist...');
  const wishlist = await sqlQuery('SELECT * FROM wishlist');
  
  for (const item of wishlist) {
    await pool.query(
      `INSERT INTO wishlist (id, user_id, course_id, added_at)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO NOTHING`,
      [item.id, item.user_id, item.course_id, item.added_at]
    );
  }
  console.log(`Migrated ${wishlist.length} wishlist items`);
}

// Reset PostgreSQL sequences
async function resetSequences() {
  console.log('Resetting sequences...');
  const tables = ['users', 'courses', 'lessons', 'enrollments', 'progress', 'certificates', 'wishlist'];
  
  for (const table of tables) {
    await pool.query(`SELECT setval('${table}_id_seq', (SELECT MAX(id) FROM ${table}))`);
  }
  console.log('Sequences reset complete');
}

// Main migration function
async function migrate() {
  try {
    console.log('Starting data migration from SQLite to PostgreSQL...\n');
    
    // Test PostgreSQL connection
    await pool.query('SELECT NOW()');
    console.log('Connected to PostgreSQL\n');
    
    // Migrate data in order (respecting foreign key constraints)
    await migrateUsers();
    await migrateCourses();
    await migrateLessons();
    await migrateEnrollments();
    await migrateProgress();
    await migrateCertificates();
    await migrateWishlist();
    
    // Reset sequences to continue from the highest ID
    await resetSequences();
    
    console.log('\n✅ Data migration completed successfully!');
  } catch (error) {
    console.error('\n❌ Migration failed:', error.message);
    process.exit(1);
  } finally {
    // Clean up
    sqliteDb.close();
    await pool.end();
  }
}

// Run migration
migrate();

