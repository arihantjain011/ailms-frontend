import { createUser, findUserByEmail, findUserById } from '../models/User.js';
import { comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';

// Register new user
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    
    // Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    
    // Create new user
    const user = await createUser({ name, email, password });
    
    // Generate token
    const token = generateToken(user.id);
    
    res.status(201).json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
}

// Login user
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Check password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Generate token
    const token = generateToken(user.id);
    
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        is_premium: user.is_premium
      }
    });
  } catch (error) {
    next(error);
  }
}

// Get current user
export async function getMe(req, res, next) {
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

