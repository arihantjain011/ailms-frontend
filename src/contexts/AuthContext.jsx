import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const API_URL = 'http://localhost:5000/api';
const STORAGE_KEY = 'eduflow_token';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(null);

  // API helper
  const apiCall = useCallback(async (endpoint, options = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  }, [token]);

  // Load user on mount
  useEffect(() => {
    const storedToken = localStorage.getItem(STORAGE_KEY);
    if (storedToken) {
      setToken(storedToken);
      fetchUser(storedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  const fetchUser = async (authToken) => {
    try {
      const data = await fetch(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${authToken}` },
      }).then(res => res.json());

      if (data.success) {
        setUser(data.user);
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem(STORAGE_KEY);
        setToken(null);
      }
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (email, password) => {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (data.token) {
      setToken(data.token);
      setUser(data.user);
      setIsAuthenticated(true);
      localStorage.setItem(STORAGE_KEY, data.token);
    }

    return data.user;
  }, [apiCall]);

  const signup = useCallback(async (name, email, password) => {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });

    if (data.token) {
      setToken(data.token);
      setUser(data.user);
      setIsAuthenticated(true);
      localStorage.setItem(STORAGE_KEY, data.token);
    }

    return data.user;
  }, [apiCall]);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const updateUser = useCallback(async (updates) => {
    const data = await apiCall('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });

    if (data.success) {
      setUser(prev => ({ ...prev, ...data.user }));
    }

    return data;
  }, [apiCall]);

  const addToWishlist = useCallback(async (courseId) => {
    if (!token) return;
    
    try {
      await apiCall('/wishlist', {
        method: 'POST',
        body: JSON.stringify({ course_id: courseId }),
      });
    } catch (error) {
      console.error('Error adding to wishlist:', error);
    }
  }, [apiCall, token]);

  const removeFromWishlist = useCallback(async (courseId) => {
    if (!token) return;
    
    try {
      await apiCall(`/wishlist/${courseId}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error('Error removing from wishlist:', error);
    }
  }, [apiCall, token]);

  const enrollInCourse = useCallback(async (courseId) => {
    if (!token) return;
    
    try {
      await apiCall('/enrollments', {
        method: 'POST',
        body: JSON.stringify({ course_id: courseId }),
      });
    } catch (error) {
      console.error('Error enrolling:', error);
    }
  }, [apiCall, token]);

  const isInWishlist = useCallback(async (courseId) => {
    if (!token) return false;
    
    try {
      const data = await apiCall('/wishlist');
      return data.wishlist?.some(item => item.course_id === courseId) || false;
    } catch {
      return false;
    }
  }, [apiCall, token]);

  const isEnrolled = useCallback(async (courseId) => {
    if (!token) return false;
    
    try {
      const data = await apiCall('/enrollments');
      return data.enrollments?.some(item => item.course_id === courseId) || false;
    } catch {
      return false;
    }
  }, [apiCall, token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        signup,
        logout,
        updateUser,
        addToWishlist,
        removeFromWishlist,
        enrollInCourse,
        isInWishlist,
        isEnrolled,
        apiCall,
        token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;

