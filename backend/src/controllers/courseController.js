import { 
  getAllCourses, 
  getCourseById, 
  getFeaturedCourses, 
  searchCourses,
  getCoursesByCategory 
} from '../models/Course.js';
import { getLessonsByCourse } from '../models/Lesson.js';
import { isEnrolled } from '../models/Enrollment.js';

// Get all courses
export async function getCourses(req, res, next) {
  try {
    const { category, search } = req.query;
    
    let courses;
    if (search) {
      courses = await searchCourses(search);
    } else if (category) {
      courses = await getCoursesByCategory(category);
    } else {
      courses = await getAllCourses();
    }
    
    // Log for debugging
    console.log(`Fetched ${courses.length} courses from database`);
    
    res.json({ success: true, courses });
  } catch (error) {
    console.error('Error fetching courses:', error);
    next(error);
  }
}

// Get featured courses
export async function getFeatured(req, res, next) {
  try {
    const courses = await getFeaturedCourses(6);
    res.json({ success: true, courses });
  } catch (error) {
    next(error);
  }
}

// Get course by ID
export async function getCourse(req, res, next) {
  try {
    const course = await getCourseById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    // Get course lessons
    const lessons = await getLessonsByCourse(req.params.id);
    
    // Check if user is enrolled (if authenticated)
    let enrolled = false;
    if (req.user) {
      enrolled = await isEnrolled(req.user.id, course.id);
    }
    
    res.json({ 
      success: true, 
      course: {
        ...course,
        lessons,
        enrolled
      }
    });
  } catch (error) {
    next(error);
  }
}

// Search courses
export async function searchCoursesHandler(req, res, next) {
  try {
    const { q } = req.query;
    const courses = await searchCourses(q);
    res.json({ success: true, courses });
  } catch (error) {
    next(error);
  }
}

