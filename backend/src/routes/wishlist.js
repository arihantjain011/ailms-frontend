import express from 'express';
import { getWishlist, addWishlist, removeWishlist } from '../controllers/wishlistController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get user wishlist
router.get('/', protect, getWishlist);

// Add to wishlist
router.post('/', protect, addWishlist);

// Remove from wishlist
router.delete('/:courseId', protect, removeWishlist);

export default router;

