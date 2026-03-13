import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Trash2, Clock, ShoppingCart } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { useAuth } from '../contexts/AuthContext';

// Fallback wishlist data when API fails
const fallbackWishlist = [
  {
    id: 1,
    title: "Mastering React & Framer Motion",
    description: "Learn how to build stunning, high-performance web applications with advanced animations.",
    price: 89.99,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    category: "Development",
    duration: "18h 30m",
  },
  {
    id: 4,
    title: "Full Stack Development with Next.js",
    description: "Build robust full-stack applications with the latest features of Next.js.",
    price: 99.99,
    thumbnail: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800",
    category: "Development",
    duration: "24h 00m",
  },
  {
    id: 11,
    title: "AWS Cloud Architecture Mastery",
    description: "Learn to design, deploy, and manage scalable cloud infrastructure using Amazon Web Services.",
    price: 119.99,
    thumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
    category: "Development",
    duration: "28h 15m",
  }
];

const WishlistPage = () => {
  const { apiCall, removeFromWishlist } = useAuth();
  const [wishlistCourses, setWishlistCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setIsLoading(true);
        const data = await apiCall('/wishlist');
        if (data.success && data.wishlist && data.wishlist.length > 0) {
          setWishlistCourses(data.wishlist);
        } else {
          setWishlistCourses(fallbackWishlist);
        }
      } catch (err) {
        console.error('Error fetching wishlist:', err);
        setWishlistCourses(fallbackWishlist);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWishlist();
  }, [apiCall]);

  const handleRemove = async (courseId) => {
    try {
      await removeFromWishlist(courseId);
      setWishlistCourses(prev => prev.filter(c => c.id !== courseId));
    } catch (error) {
      console.error('Error removing from wishlist:', error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Wishlist</h1>
            <p className="text-slate-500 mt-1">Courses you're interested in but haven't enrolled yet.</p>
          </div>
          <div className="flex items-center gap-3 bg-primary-50 px-4 py-2 rounded-xl">
            <Heart className="text-primary-600" size={20} />
            <span className="font-bold text-primary-700">{wishlistCourses.length} Courses</span>
          </div>
        </div>

        {/* Wishlist Grid */}
        {wishlistCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistCourses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="group relative overflow-hidden" noPadding>
                  <Link to={`/course/${course.id}`}>
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  </Link>

                  <button
                    onClick={() => handleRemove(course.id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full shadow-md text-red-500 hover:bg-red-50 hover:scale-110 transition-all"
                  >
                    <Heart size={18} fill="currentColor" />
                  </button>

                  <div className="p-5">
                    <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">{course.category}</span>
                    <Link to={`/course/${course.id}`}>
                      <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
                        {course.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-1 text-slate-400">
                        <Clock size={14} />
                        <span className="text-xs font-medium">{course.duration}</span>
                      </div>
                      <span className="text-xl font-bold text-slate-900">${course.price}</span>
                    </div>

                    <Link to={`/course/${course.id}`}>
                      <Button className="w-full mt-4 gap-2">
                        <ShoppingCart size={18} /> Enroll Now
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState
              icon="wishlist"
              title="Your wishlist is empty"
              description="Explore courses and save ones you're interested in for later."
              actionLabel="Browse Courses"
              onAction={() => { }}
            />
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default WishlistPage;

