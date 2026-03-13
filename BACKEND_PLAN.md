# EduFlow LMS Backend Plan
## Tech Stack: Node.js + Express + SQLite

---

## 1. Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js       # SQLite connection & setup
│   ├── middleware/
│   │   ├── auth.js          # JWT authentication middleware
│   │   ├── errorHandler.js   # Global error handling
│   │   └── validate.js       # Request validation
│   ├── models/
│   │   ├── User.js          # User model
│   │   ├── Course.js        # Course model
│   │   ├── Enrollment.js    # Course enrollment model
│   │   ├── Progress.js      # Learning progress model
│   │   ├── Certificate.js   # Certificate model
│   │   └── Wishlist.js     # Wishlist model
│   ├── routes/
│   │   ├── auth.js         # Auth routes (login, signup)
│   │   ├── users.js        # User routes
│   │   ├── courses.js      # Course routes
│   │   ├── enrollments.js  # Enrollment routes
│   │   ├── progress.js     # Progress routes
│   │   └── certificates.js # Certificate routes
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── courseController.js
│   │   ├── enrollmentController.js
│   │   ├── progressController.js
│   │   └── certificateController.js
│   ├── utils/
│   │   ├── jwt.js         # JWT utilities
│   │   ├── password.js     # Password hashing
│   │   └── helpers.js      # Helper functions
│   └── app.js             # Express app setup
├── database.sqlite        # SQLite database file
├── package.json
└── .env                  # Environment variables
```

---

## 2. Database Schema

### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| name | TEXT NOT NULL | Full name |
| email | TEXT UNIQUE NOT NULL | Email address |
| password | TEXT NOT NULL | Hashed password |
| avatar | TEXT | Profile avatar URL |
| role | TEXT DEFAULT 'student' | 'student' or 'instructor' |
| bio | TEXT | User biography |
| location | TEXT | User location |
| website | TEXT | Personal website |
| is_premium | INTEGER DEFAULT 0 | Premium status |
| created_at | DATETIME | Creation timestamp |
| updated_at | DATETIME | Last update timestamp |

### Courses Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| title | TEXT NOT NULL | Course title |
| description | TEXT | Course description |
| instructor_id | INTEGER | Foreign key to users |
| price | REAL NOT NULL | Course price |
| thumbnail | TEXT | Course thumbnail URL |
| category | TEXT | Course category |
| level | TEXT | 'Beginner', 'Intermediate', 'Advanced' |
| duration | TEXT | Total duration |
| lessons_count | INTEGER | Number of lessons |
| rating | REAL DEFAULT 0 | Average rating |
| reviews_count | INTEGER DEFAULT 0 | Number of reviews |
| is_published | INTEGER DEFAULT 0 | Published status |
| created_at | DATETIME | Creation timestamp |
| updated_at | DATETIME | Last update timestamp |

### Lessons Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| course_id | INTEGER | Foreign key to courses |
| title | TEXT NOT NULL | Lesson title |
| description | TEXT | Lesson description |
| video_url | TEXT | Video URL |
| duration | TEXT | Lesson duration |
| order | INTEGER | Lesson order number |
| is_free | INTEGER DEFAULT 0 | Free preview lesson |
| created_at | DATETIME | Creation timestamp |

### Enrollments Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| user_id | INTEGER | Foreign key to users |
| course_id | INTEGER | Foreign key to courses |
| enrolled_at | DATETIME | Enrollment timestamp |
| completed_at | DATETIME | Completion timestamp |

### Progress Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| user_id | INTEGER | Foreign key to users |
| lesson_id | INTEGER | Foreign key to lessons |
| completed | INTEGER DEFAULT 0 | Completion status |
| watched_seconds | INTEGER | Watch time in seconds |
| completed_at | DATETIME | Completion timestamp |

### Certificates Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| user_id | INTEGER | Foreign key to users |
| course_id | INTEGER | Foreign key to courses |
| certificate_number | TEXT UNIQUE | Unique certificate ID |
| issued_at | DATETIME | Issue timestamp |

### Wishlist Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| user_id | INTEGER | Foreign key to users |
| course_id | INTEGER | Foreign key to courses |
| added_at | DATETIME | Added timestamp |

---

## 3. API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| POST | /api/auth/logout | Logout user |
| GET | /api/auth/me | Get current user |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users/profile | Get user profile |
| PUT | /api/users/profile | Update user profile |
| PUT | /api/users/password | Change password |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/courses | Get all courses |
| GET | /api/courses/:id | Get course details |
| GET | /api/courses/featured | Get featured courses |
| GET | /api/courses/search | Search courses |

### Enrollments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/enrollments | Enroll in course |
| GET | /api/enrollments | Get user enrollments |
| DELETE | /api/enrollments/:id | Unenroll from course |

### Progress
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/progress | Mark lesson complete |
| GET | /api/progress/:courseId | Get course progress |

### Certificates
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/certificates | Get user certificates |
| GET | /api/certificates/:id | Get certificate details |

### Wishlist
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/wishlist | Get user wishlist |
| POST | /api/wishlist | Add to wishlist |
| DELETE | /api/wishlist/:courseId | Remove from wishlist |

---

## 4. Implementation Steps

### Phase 1: Setup & Configuration
1. Initialize backend package.json
2. Install dependencies (express, sqlite3, bcryptjs, jsonwebtoken, cors, dotenv)
3. Set up Express server
4. Configure SQLite database
5. Create database schema

### Phase 2: Authentication
1. Create User model
2. Implement password hashing
3. Create JWT utilities
4. Build auth routes & controllers
5. Add auth middleware

### Phase 3: Core Features
1. Create Course model & routes
2. Create Enrollment model & routes
3. Create Progress model & routes
4. Create Certificate model & routes
5. Create Wishlist model & routes

### Phase 4: Advanced Features
1. Add course search & filtering
2. Implement pagination
3. Add course ratings
4. Create certificate generation

### Phase 5: Integration
1. Update frontend API calls
2. Connect to backend
3. Add error handling
4. Testing & debugging

---

## 5. Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "sqlite3": "^5.1.6",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express-validator": "^7.0.1"
  }
}
```

---

## 6. Next Steps

1. **Confirm this plan** - Let me know if you want any changes
2. **Start Phase 1** - Set up backend project structure
3. **Proceed step by step** - I'll implement each phase

Shall I start building the backend?
