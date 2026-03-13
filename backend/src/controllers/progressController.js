import { updateProgress, getCourseProgress, getLessonProgress, getCompletedLessonsCount } from '../models/Progress.js';
import { getLessonsByCourse } from '../models/Lesson.js';
import { getCourseById } from '../models/Course.js';
import { isEnrolled } from '../models/Enrollment.js';

// Update progress (mark lesson complete)
export async function updateLessonProgress(req, res, next) {
  try {
    const { lesson_id, completed, watched_seconds } = req.body;
    const user_id = req.user.id;
    
    const progress = await updateProgress({ 
      user_id, 
      lesson_id, 
      completed, 
      watched_seconds 
    });
    
    res.json({ success: true, progress });
  } catch (error) {
    next(error);
  }
}

// Get course progress
export async function getProgress(req, res, next) {
  try {
    const { courseId } = req.params;
    const user_id = req.user.id;
    
    // Check if enrolled
    const enrolled = await isEnrolled(user_id, courseId);
    if (!enrolled) {
      return res.status(403).json({ message: 'Not enrolled in this course' });
    }
    
    // Get course details
    const course = await getCourseById(courseId);
    const lessons = await getLessonsByCourse(courseId);
    const progress = await getCourseProgress(user_id, courseId);
    const completedCount = await getCompletedLessonsCount(user_id, courseId);
    
    // Calculate percentage
    const totalLessons = lessons.length;
    const percentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
    
    res.json({ 
      success: true, 
      progress: {
        course,
        lessons,
        progress,
        completedCount,
        totalLessons,
        percentage
      }
    });
  } catch (error) {
    next(error);
  }
}

// Get lesson progress
export async function getLessonProgressHandler(req, res, next) {
  try {
    const { lessonId } = req.params;
    const user_id = req.user.id;
    
    const progress = await getLessonProgress(user_id, lessonId);
    res.json({ success: true, progress });
  } catch (error) {
    next(error);
  }
}

