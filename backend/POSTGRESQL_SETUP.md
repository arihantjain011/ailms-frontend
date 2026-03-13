# PostgreSQL Migration Setup Guide

This guide will help you migrate your EduFlow backend from SQLite to PostgreSQL.

## Prerequisites

- PostgreSQL installed on your system
- Node.js and npm installed

---

## Step 1: Install PostgreSQL

### Windows (using PostgreSQL installer)
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer (postgresql-xx.x.x-x-windows-x64.exe)
3. During installation:
   - Set password for superuser `postgres`: **Arih@1234**
   - Keep default port: **5432**
   - Complete the installation

### Verify Installation
Open Command Prompt and run:
```bash
psql --version
```

---

## Step 2: Create the Database

### Option A: Using pgAdmin (GUI)
1. Open pgAdmin (installed with PostgreSQL)
2. Connect to server (enter password **Arih@1234** if prompted)
3. Right-click on "Databases" → "Create" → "Database"
4. Set database name: **Student**
5. Click "Save"

### Option B: Using Command Line
```bash
# Connect to PostgreSQL
psql -U postgres -h localhost

# Create database
CREATE DATABASE Student;

# Exit
\q
```

---

## Step 3: Install Dependencies

Navigate to the backend directory and install the new dependencies:

```bash
cd backend
npm install
```

This will install:
- `pg` - PostgreSQL client for Node.js
- `sqlite3` (as devDependency for migration only)

---

## Step 4: Update Environment Variables

The application is pre-configured with the following defaults:
- **Database**: Student
- **Password**: Arih@1234
- **Host**: localhost
- **Port**: 5432

If you need to customize these, create a `.env` file in the `backend` folder:

```env
# PostgreSQL Configuration
PG_USER=postgres
PG_HOST=localhost
PG_DATABASE=Student
PG_PASSWORD=Arih@1234
PG_PORT=5432

# Server Configuration
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

---

## Step 5: Run the Backend

Start the server:

```bash
cd backend
npm run dev
```

The server will:
1. Connect to PostgreSQL
2. Automatically create all tables if they don't exist
3. Start listening on port 5000

---

## Step 6: Migrate Existing Data (Optional)

If you have existing data in SQLite that you want to migrate to PostgreSQL:

```bash
cd backend
npm run migrate
```

This will:
1. Read all data from `database.sqlite`
2. Insert it into PostgreSQL
3. Reset sequences to continue from the highest ID

---

## Configuration Files

### Key Files Modified:

| File | Purpose |
|------|---------|
| `src/config/database.js` | PostgreSQL connection pool |
| `src/models/*.js` | All model files updated for PostgreSQL |
| `scripts/postgres-schema.sql` | PostgreSQL schema (manual setup) |
| `scripts/migrate-data.js` | Data migration script |
| `package.json` | Added `pg` dependency |

---

## Verification

### Check if PostgreSQL is connected:
```bash
# The server should show:
# "Connected to PostgreSQL database"
```

### Test the API:
```bash
# Health check
curl http://localhost:5000/api/health

# Response should be:
# {"status":"ok","message":"EduFlow API is running"}
```

---

## Troubleshooting

### Connection Issues

**Error: Connection refused**
- Make sure PostgreSQL is running
- Check if port 5432 is correct
- Verify firewall settings

**Error: Database "Student" does not exist**
- Create the database first (Step 2)

**Error: Authentication failed**
- Verify username and password in `.env`
- Default: postgres / Arih@1234

### Reset Everything

If you need to start fresh:

```bash
# Drop all tables in PostgreSQL
psql -U postgres -d Student -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"

# Or use pgAdmin to drop and recreate the database
```

---

## API Endpoints

Once connected to PostgreSQL, these endpoints are available:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/courses | Get all courses |
| GET | /api/courses/:id | Get course details |
| POST | /api/enrollments | Create enrollment |
| GET | /api/enrollments/:userId | Get user enrollments |
| POST | /api/progress | Update progress |
| GET | /api/progress/:userId/:courseId | Get course progress |
| GET | /api/certificates/:userId | Get user certificates |
| GET | /api/wishlist/:userId | Get user wishlist |
| POST | /api/wishlist | Add to wishlist |
| DELETE | /api/wishlist/:userId/:courseId | Remove from wishlist |

---

## Summary

✅ PostgreSQL installed  
✅ Database "Student" created  
✅ Dependencies installed  
✅ Backend configured for PostgreSQL  
✅ Server running with PostgreSQL  

Your EduFlow backend is now fully migrated to PostgreSQL!

