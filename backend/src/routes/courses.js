import express from 'express';
import { getCourses, getFeatured, getCourse, searchCoursesHandler } from '../controllers/courseController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all courses
router.get('/', getCourses);

// Get featured courses
router.get('/featured', getFeatured);

// Search courses
router.get('/search', searchCoursesHandler);

// Get course by ID
router.get('/:id', optionalAuth, getCourse);

export default router;

