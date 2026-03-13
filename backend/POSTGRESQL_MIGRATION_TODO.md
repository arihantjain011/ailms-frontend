# PostgreSQL Migration TODO

## Status: COMPLETED (Requires PostgreSQL Installation)

### Step 1: Update package.json
- [x] Add `pg` package for PostgreSQL
- [x] Keep `sqlite3` for data migration (read-only)

### Step 2: Update database configuration
- [x] Create PostgreSQL database.js with connection pool

### Step 3: Create PostgreSQL schema
- [x] Create postgres-schema.sql with all 7 tables

### Step 4: Update Models
- [x] User.js
- [x] Course.js
- [x] Lesson.js
- [x] Enrollment.js
- [x] Progress.js
- [x] Certificate.js
- [x] Wishlist.js

### Step 5: Create Migration Scripts
- [x] Create migrate-data.js script
- [x] Create postgres-schema.sql

### Step 6: Documentation
- [x] Create setup instructions
- [x] Update .env configuration

### Step 7: Install Dependencies
- [x] npm packages installed

## Pending: PostgreSQL Installation Required

