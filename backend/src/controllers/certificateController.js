import { createCertificate, getUserCertificates, getCertificateById, getCertificateByNumber, hasCertificate } from '../models/Certificate.js';
import { isEnrolled } from '../models/Enrollment.js';
import { getCompletedLessonsCount } from '../models/Progress.js';
import { getLessonsByCourse } from '../models/Lesson.js';

// Get user certificates
export async function getCertificates(req, res, next) {
  try {
    const user_id = req.user.id;
    const certificates = await getUserCertificates(user_id);
    res.json({ success: true, certificates });
  } catch (error) {
    next(error);
  }
}

// Get certificate by ID
export async function getCertificate(req, res, next) {
  try {
    const certificate = await getCertificateById(req.params.id);
    
    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }
    
    res.json({ success: true, certificate });
  } catch (error) {
    next(error);
  }
}

// Verify certificate
export async function verifyCertificate(req, res, next) {
  try {
    const { certificateNumber } = req.params;
    const certificate = await getCertificateByNumber(certificateNumber);
    
    if (!certificate) {
      return res.status(404).json({ valid: false, message: 'Certificate not found' });
    }
    
    res.json({ 
      valid: true, 
      certificate: {
        certificate_number: certificate.certificate_number,
        course_title: certificate.course_title,
        user_name: certificate.user_name,
        instructor_name: certificate.instructor_name,
        issued_at: certificate.issued_at
      }
    });
  } catch (error) {
    next(error);
  }
}

// Generate certificate (for completed courses)
export async function generateCertificate(req, res, next) {
  try {
    const { course_id } = req.body;
    const user_id = req.user.id;
    
    // Check if already has certificate
    const alreadyHas = await hasCertificate(user_id, course_id);
    if (alreadyHas) {
      return res.status(400).json({ message: 'Certificate already generated for this course' });
    }
    
    // Check if enrolled
    const enrolled = await isEnrolled(user_id, course_id);
    if (!enrolled) {
      return res.status(403).json({ message: 'Not enrolled in this course' });
    }
    
    // Check if all lessons are completed
    const lessons = await getLessonsByCourse(course_id);
    const completedCount = await getCompletedLessonsCount(user_id, course_id);
    
    if (completedCount < lessons.length) {
      return res.status(400).json({ 
        message: 'Complete all lessons to generate certificate',
        completed: completedCount,
        total: lessons.length
      });
    }
    
    // Create certificate
    const certificate = await createCertificate({ user_id, course_id });
    
    res.status(201).json({ success: true, certificate });
  } catch (error) {
    next(error);
  }
}

