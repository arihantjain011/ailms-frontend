import express from 'express';
import { enroll, getEnrollments, unenroll } from '../controllers/enrollmentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Enroll in course
router.post('/', protect, enroll);

// Get user enrollments
router.get('/', protect, getEnrollments);

// Unenroll from course
router.delete('/:id', protect, unenroll);

export default router;

