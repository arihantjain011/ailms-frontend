# SQLite to PostgreSQL Migration Plan

## Information Gathered

### Current Project Structure
- **Backend Framework**: Express.js with vanilla SQLite3 (no ORM)
- **Database**: SQLite (database.sqlite file)
- **Package**: `sqlite3` v5.1.6

### Current Database Schema (7 Tables)

1. **users**
   - id (INTEGER PRIMARY KEY AUTOINCREMENT)
   - name (TEXT)
   - email (TEXT UNIQUE)
   - password (TEXT)
   - avatar (TEXT)
   - role (TEXT DEFAULT 'student')
   - bio (TEXT)
   - location (TEXT)
   - website (TEXT)
   - is_premium (INTEGER DEFAULT 0)
   - created_at (DATETIME)
   - updated_at (DATETIME)

2. **courses**
   - id (INTEGER PRIMARY KEY AUTOINCREMENT)
   - title (TEXT)
   - description (TEXT)
   - instructor_id (INTEGER FK)
   - price (REAL)
   - thumbnail (TEXT)
   - category (TEXT)
   - level (TEXT)
   - duration (TEXT)
   - lessons_count (INTEGER DEFAULT 0)
   - rating (REAL DEFAULT 0)
   - reviews_count (INTEGER DEFAULT 0)
   - is_published (INTEGER DEFAULT 0)
   - created_at (DATETIME)
   - updated_at (DATETIME)

3. **lessons**
   - id (INTEGER PRIMARY KEY AUTOINCREMENT)
   - course_id (INTEGER FK)
   - title (TEXT)
   - description (TEXT)
   - video_url (TEXT)
   - duration (TEXT)
   - "order" (INTEGER)
   - is_free (INTEGER DEFAULT 0)
   - created_at (DATETIME)

4. **enrollments**
   - id (INTEGER PRIMARY KEY AUTOINCREMENT)
   - user_id (INTEGER FK)
   - course_id (INTEGER FK)
   - enrolled_at (DATETIME)
   - completed_at (DATETIME)
   - UNIQUE(user_id, course_id)

5. **progress**
   - id (INTEGER PRIMARY KEY AUTOINCREMENT)
   - user_id (INTEGER FK)
   - lesson_id (INTEGER FK)
   - completed (INTEGER DEFAULT 0)
   - watched_seconds (INTEGER DEFAULT 0)
   - completed_at (DATETIME)
   - UNIQUE(user_id, lesson_id)

6. **certificates**
   - id (INTEGER PRIMARY KEY AUTOINCREMENT)
   - user_id (INTEGER FK)
   - course_id (INTEGER FK)
   - certificate_number (TEXT UNIQUE)
   - issued_at (DATETIME)

7. **wishlist**
   - id (INTEGER PRIMARY KEY AUTOINCREMENT)
   - user_id (INTEGER FK)
   - course_id (INTEGER FK)
   - added_at (DATETIME)
   - UNIQUE(user_id, course_id)

### SQLite to PostgreSQL Type Mapping

| SQLite Type | PostgreSQL Type | Notes |
|-------------|-----------------|-------|
| INTEGER PRIMARY KEY AUTOINCREMENT | SERIAL PRIMARY KEY | Auto-increment |
| INTEGER | INTEGER | - |
| REAL | DOUBLE PRECISION | Better precision for prices/ratings |
| TEXT | TEXT | - |
| DATETIME | TIMESTAMP | - |
| INTEGER DEFAULT 0 | INTEGER DEFAULT 0 | For booleans, keep as INTEGER or use BOOLEAN |

### SQLite-Specific Syntax to Replace

1. `INTEGER PRIMARY KEY AUTOINCREMENT` → `SERIAL PRIMARY KEY`
2. `DATETIME DEFAULT CURRENT_TIMESTAMP` → `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
3. `REAL` → `DOUBLE PRECISION`
4. `"order"` column → Keep as "order" with quotes (reserved word in PostgreSQL)
5. `ON CONFLICT(user_id, lesson_id)` - Works in PostgreSQL too (upsert)
6. `db.run()` with callback → Need async/await pattern with node-postgres
7. `db.get()` → `db.query()` returning single row
8. `db.all()` → `db.query()` returning all rows
9. `?` placeholders → `$1, $2, $3` parameter placeholders

## Plan

### Step 1: Install PostgreSQL Dependencies
- Install `pg` package (node-postgres)
- Update package.json

### Step 2: Update package.json
- Remove `sqlite3` dependency (optional, can keep for reference)
- Add `pg` and `pg-native` dependencies

### Step 3: Create PostgreSQL Database Configuration
- Update `backend/src/config/database.js` to use PostgreSQL
- Create connection pool
- Update SQL schema for PostgreSQL

### Step 4: Create PostgreSQL Schema Script
- Create `backend/scripts/postgres-schema.sql`
- Convert all 7 tables to PostgreSQL syntax

### Step 5: Update All Model Files (7 files)
- User.js, Course.js, Lesson.js, Enrollment.js, Progress.js, Certificate.js, Wishlist.js
- Replace sqlite3 calls with pg pool queries
- Change `?` to `$1, $2, etc.`

### Step 6: Update .env Configuration
- Add PostgreSQL connection variables (keep credentials private)

### Step 7: Create Data Migration Script
- Create `backend/scripts/migrate-data.js`
- Export data from SQLite and import to PostgreSQL

### Step 8: Create Setup Instructions
- Document PostgreSQL installation
- Document database creation
- Document running migration

## Dependent Files to be Edited

1. `backend/package.json`
2. `backend/src/config/database.js`
3. `backend/src/models/User.js`
4. `backend/src/models/Course.js`
5. `backend/src/models/Lesson.js`
6. `backend/src/models/Enrollment.js`
7. `backend/src/models/Progress.js`
8. `backend/src/models/Certificate.js`
9. `backend/src/models/Wishlist.js`

## New Files to Create

1. `backend/scripts/postgres-schema.sql` - PostgreSQL schema
2. `backend/scripts/migrate-data.js` - Data migration script
3. `backend/.env.postgres` - Example environment config

## Followup Steps

1. Install PostgreSQL on the system
2. Create the database
3. Run the schema script
4. Run the data migration
5. Test the application

