import pg from 'pg';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import sqlite3 from 'sqlite3';
import fs from 'fs';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// PostgreSQL connection pool
const { Pool } = pg;

const pool = new Pool({
  user: process.env.PG_USER || 'postgres',
  host: process.env.PG_HOST || 'localhost',
  database: process.env.PG_DATABASE || 'Student',
  password: process.env.PG_PASSWORD || 'Arih@1234',
  port: process.env.PG_PORT || 5432,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('connect', () => {
  console.log('Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// SQLite for data migration only
const sqliteDbPath = join(__dirname, '../../database.sqlite');
let sqliteDb = null;

// Check if database has data
async function checkDatabaseHasData() {
  try {
    const result = await pool.query('SELECT COUNT(*) FROM courses');
    const count = parseInt(result.rows[0].count);
    return count > 0;
  } catch (err) {
    console.log('Database check failed:', err.message);
    return false;
  }
}

// Seed initial data if database is empty
async function seedInitialData() {
  try {
    // Check if data already exists
    const hasData = await checkDatabaseHasData();
    if (hasData) {
      console.log('Database already has data, skipping seed');
      return;
    }

    console.log('Seeding initial data...');

    // Generate password hash for default password "password123"
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create a default instructor
    const instructorResult = await pool.query(`
      INSERT INTO users (name, email, password, role, bio)
      VALUES ('Aditya Sharma', 'aditya@eduflow.com', $1, 'instructor', 'Senior Software Developer with 10+ years of experience')
      ON CONFLICT (email) DO NOTHING
      RETURNING id
    `, [hashedPassword]);
    
    const instructorId = instructorResult.rows[0]?.id;
    
    // If instructor wasn't created, get existing one
    let finalInstructorId = instructorId;
    if (!finalInstructorId) {
      const existing = await pool.query("SELECT id FROM users WHERE role = 'instructor' LIMIT 1");
      finalInstructorId = existing.rows[0]?.id;
    }

    if (!finalInstructorId) {
      console.log('No instructor found, creating one...');
      const newInstructor = await pool.query(`
        INSERT INTO users (name, email, password, role)
        VALUES ('Default Instructor', 'instructor@eduflow.com', $1, 'instructor')
        RETURNING id
      `, [hashedPassword]);
      finalInstructorId = newInstructor.rows[0].id;
    }

    // Create a default student user for testing
    const studentResult = await pool.query(`
      INSERT INTO users (name, email, password, role)
      VALUES ('Test Student', 'student@eduflow.com', $1, 'student')
      ON CONFLICT (email) DO NOTHING
      RETURNING id
    `, [hashedPassword]);
    
    console.log('Default users created - Student: student@eduflow.com / password123');

    // Sample courses to seed
    const sampleCourses = [
      {
        title: "Mastering React & Framer Motion",
        description: "Learn how to build stunning, high-performance web applications with advanced animations.",
        price: 89.99,
        category: "Development",
        level: "Intermediate",
        duration: "18h 30m",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "UI/UX Design for SaaS Products",
        description: "Deep dive into product design principles that matter for modern software companies.",
        price: 74.99,
        category: "Design",
        level: "All Levels",
        duration: "12h 15m",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Advanced Tailwind CSS Techniques",
        description: "Go beyond the basics and learn how to build complex layouts and custom design systems.",
        price: 49.99,
        category: "Development",
        level: "Advanced",
        duration: "8h 45m",
        thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Full Stack Development with Next.js",
        description: "Build robust full-stack applications with the latest features of Next.js.",
        price: 99.99,
        category: "Development",
        level: "Intermediate",
        duration: "24h 00m",
        thumbnail: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Python for Data Science & Machine Learning",
        description: "Master Python programming and machine learning concepts for data analysis.",
        price: 129.99,
        category: "Data Science",
        level: "Beginner",
        duration: "32h 15m",
        thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Digital Marketing Masterclass",
        description: "Learn modern digital marketing strategies including SEO, social media, and paid advertising.",
        price: 79.99,
        category: "Marketing",
        level: "All Levels",
        duration: "15h 30m",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
      }
    ];

    for (const course of sampleCourses) {
      await pool.query(`
        INSERT INTO courses (title, description, instructor_id, price, thumbnail, category, level, duration, lessons_count, is_published, rating, reviews_count)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 0, 1, 4.5, 100)
      `, [course.title, course.description, finalInstructorId, course.price, course.thumbnail, course.category, course.level, course.duration]);
    }

    console.log('Initial data seeded successfully!');
  } catch (err) {
    console.error('Error seeding initial data:', err.message);
  }
}

// Initialize PostgreSQL database
async function initializePostgresDatabase() {
  const client = await pool.connect();
  try {
    // Create Users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        avatar TEXT,
        role TEXT DEFAULT 'student',
        bio TEXT,
        location TEXT,
        website TEXT,
        is_premium INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Courses table
    await client.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        instructor_id INTEGER REFERENCES users(id),
        price DOUBLE PRECISION NOT NULL,
        thumbnail TEXT,
        category TEXT,
        level TEXT,
        duration TEXT,
        lessons_count INTEGER DEFAULT 0,
        rating DOUBLE PRECISION DEFAULT 0,
        reviews_count INTEGER DEFAULT 0,
        is_published INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Lessons table
    await client.query(`
      CREATE TABLE IF NOT EXISTS lessons (
        id SERIAL PRIMARY KEY,
        course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        description TEXT,
        video_url TEXT,
        duration TEXT,
        "order" INTEGER,
        is_free INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Enrollments table
    await client.query(`
      CREATE TABLE IF NOT EXISTS enrollments (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        course_id INTEGER NOT NULL REFERENCES courses(id),
        enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP,
        UNIQUE(user_id, course_id)
      )
    `);

    // Create Progress table
    await client.query(`
      CREATE TABLE IF NOT EXISTS progress (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
        completed INTEGER DEFAULT 0,
        watched_seconds INTEGER DEFAULT 0,
        completed_at TIMESTAMP,
        UNIQUE(user_id, lesson_id)
      )
    `);

    // Create Certificates table
    await client.query(`
      CREATE TABLE IF NOT EXISTS certificates (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        course_id INTEGER NOT NULL REFERENCES courses(id),
        certificate_number TEXT UNIQUE NOT NULL,
        issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Wishlist table
    await client.query(`
      CREATE TABLE IF NOT EXISTS wishlist (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        course_id INTEGER NOT NULL REFERENCES courses(id),
        added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, course_id)
      )
    `);

    // Create indexes for better performance
    await client.query(`CREATE INDEX IF NOT EXISTS idx_courses_instructor ON courses(instructor_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_courses_published ON courses(is_published)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_lessons_course ON lessons(course_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_enrollments_user ON enrollments(user_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_enrollments_course ON enrollments(course_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_progress_user ON progress(user_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_progress_lesson ON progress(lesson_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_certificates_user ON certificates(user_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_certificates_course ON certificates(course_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_wishlist_user ON wishlist(user_id)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_wishlist_course ON wishlist(course_id)`);

    console.log('PostgreSQL database tables created successfully');
  } catch (err) {
    console.error('Error creating PostgreSQL tables:', err.message);
  } finally {
    client.release();
  }
}

// Initialize database on module load
initializePostgresDatabase().then(() => {
  // After tables are created, seed initial data if needed
  seedInitialData();
});

// Export pool for use in models
export default pool;

// Also export sqlite for migration purposes
export function getSqliteDb() {
  if (!sqliteDb) {
    sqliteDb = new sqlite3.Database(sqliteDbPath);
  }
  return sqliteDb;
}

export { pool };

