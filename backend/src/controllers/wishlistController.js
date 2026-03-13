import { addToWishlist, getUserWishlist, isInWishlist, removeFromWishlist } from '../models/Wishlist.js';
import { getCourseById } from '../models/Course.js';

// Get user wishlist
export async function getWishlist(req, res, next) {
  try {
    const user_id = req.user.id;
    const wishlist = await getUserWishlist(user_id);
    res.json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
}

// Add to wishlist
export async function addWishlist(req, res, next) {
  try {
    const { course_id } = req.body;
    const user_id = req.user.id;
    
    // Check if already in wishlist
    const alreadyInWishlist = await isInWishlist(user_id, course_id);
    if (alreadyInWishlist) {
      return res.status(400).json({ message: 'Course already in wishlist' });
    }
    
    // Check if course exists
    const course = await getCourseById(course_id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    const wishlistItem = await addToWishlist({ user_id, course_id });
    
    res.status(201).json({ success: true, wishlist: { ...wishlistItem, ...course } });
  } catch (error) {
    next(error);
  }
}

// Remove from wishlist
export async function removeWishlist(req, res, next) {
  try {
    const { courseId } = req.params;
    const user_id = req.user.id;
    
    await removeFromWishlist(user_id, courseId);
    res.json({ success: true, message: 'Removed from wishlist' });
  } catch (error) {
    next(error);
  }
}

