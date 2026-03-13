import express from 'express';
import { updateLessonProgress, getProgress, getLessonProgressHandler } from '../controllers/progressController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Update lesson progress
router.post('/', protect, updateLessonProgress);

// Get course progress
router.get('/:courseId', protect, getProgress);

// Get lesson progress
router.get('/lesson/:lessonId', protect, getLessonProgressHandler);

export default router;

