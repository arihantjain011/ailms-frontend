import { createEnrollment, getUserEnrollments, isEnrolled, deleteEnrollment, getEnrollmentById } from '../models/Enrollment.js';
import { getCourseById } from '../models/Course.js';

// Enroll in a course
export async function enroll(req, res, next) {
  try {
    const { course_id } = req.body;
    const user_id = req.user.id;
    
    // Check if already enrolled
    const alreadyEnrolled = await isEnrolled(user_id, course_id);
    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }
    
    // Get course details
    const course = await getCourseById(course_id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    // Create enrollment
    const enrollment = await createEnrollment({ user_id, course_id });
    
    res.status(201).json({ 
      success: true, 
      enrollment: {
        ...enrollment,
        title: course.title,
        thumbnail: course.thumbnail,
        price: course.price
      }
    });
  } catch (error) {
    next(error);
  }
}

// Get user enrollments
export async function getEnrollments(req, res, next) {
  try {
    const user_id = req.user.id;
    const enrollments = await getUserEnrollments(user_id);
    res.json({ success: true, enrollments });
  } catch (error) {
    next(error);
  }
}

// Delete enrollment (unenroll)
export async function unenroll(req, res, next) {
  try {
    const { id } = req.params;
    const user_id = req.user.id;
    
    // Get enrollment
    const enrollment = await getEnrollmentById(id);
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    
    // Check ownership
    if (enrollment.user_id !== user_id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    await deleteEnrollment(id);
    res.json({ success: true, message: 'Unenrolled successfully' });
  } catch (error) {
    next(error);
  }
}

