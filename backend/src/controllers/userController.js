import { findUserById, updateUser, updateUserPassword } from '../models/User.js';
import { comparePassword } from '../utils/password.js';

// Get user profile
export async function getProfile(req, res, next) {
  try {
    const user = await findUserById(req.user.id);
    res.json({ 
      success: true, 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        bio: user.bio,
        location: user.location,
        website: user.website,
        is_premium: user.is_premium,
        created_at: user.created_at
      }
    });
  } catch (error) {
    next(error);
  }
}

// Update user profile
export async function updateProfile(req, res, next) {
  try {
    const { name, avatar, bio, location, website } = req.body;
    const user = await updateUser(req.user.id, { name, avatar, bio, location, website });
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
}

// Change password
export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await findUserById(req.user.id);
    
    // Verify current password
    const isMatch = await comparePassword(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    
    await updateUserPassword(req.user.id, newPassword);
    res.json({ success: true, message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
}

