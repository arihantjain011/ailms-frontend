import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Search, Bell, User, X, ChevronDown, Menu } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const searchRef = useRef(null);
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
        setShowUserMenu(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-primary-600 p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
                                <GraduationCap size={24} />
                            </div>
                            <span className="font-display font-bold text-xl tracking-tight text-slate-900">EduFlow</span>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <NavLink to="/courses" className="nav-link">Courses</NavLink>
                        <NavLink to="/mentors" className="nav-link">Mentors</NavLink>
                        <NavLink to="/pricing" className="nav-link">Pricing</NavLink>
                        <NavLink to="/enterprise" className="nav-link">Enterprise</NavLink>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-2">

                        {/* Search */}
                        <div className="relative" ref={searchRef}>
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="p-2 text-slate-500 hover:text-primary-600 hover:bg-slate-100 rounded-full transition-all"
                            >
                                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
                            </button>

                            <AnimatePresence>
                                {isSearchOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                        className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-3"
                                    >
                                        <form onSubmit={handleSearch}>
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder="Search courses..."
                                                className="w-full h-11 px-4 bg-slate-50 border-none rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-slate-900 placeholder:text-slate-400"
                                                autoFocus
                                            />
                                        </form>
                                        <div className="mt-3 pt-3 border-t border-slate-100">
                                            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider px-2">Popular Searches</p>
                                            <div className="mt-2 space-y-1">
                                                {['React', 'UI/UX Design', 'Python', 'JavaScript'].map((term) => (
                                                    <button
                                                        key={term}
                                                        onClick={() => {
                                                            navigate(`/courses?search=${term}`);
                                                            setIsSearchOpen(false);
                                                        }}
                                                        className="w-full text-left px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
                                                    >
                                                        {term}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Auth Buttons / User Menu */}
                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-xl transition-all"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
                                        {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                                    </div>
                                    <ChevronDown size={16} className={`text-slate-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {showUserMenu && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                            className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
                                        >
                                            <div className="p-4 border-b border-slate-100">
                                                <p className="font-bold text-slate-900">{user?.name}</p>
                                                <p className="text-sm text-slate-500">{user?.email}</p>
                                            </div>
                                            <div className="p-2">
                                                <Link to="/dashboard" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                    Dashboard
                                                </Link>
                                                <Link to="/my-courses" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                    My Courses
                                                </Link>
                                                <Link to="/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                    Profile
                                                </Link>
                                                <Link to="/settings" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                    Settings
                                                </Link>
                                            </div>
                                            <div className="p-2 border-t border-slate-100">
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                                                >
                                                    Sign Out
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <div className="hidden sm:flex items-center gap-2">
                                <Link to="/login">
                                    <button className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium">Log in</button>
                                </Link>
                                <Link to="/signup">
                                    <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">Join for free</button>
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden border-t border-slate-100 py-4"
                        >
                            <div className="space-y-2">
                                <NavLink to="/courses" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg nav-link">Courses</NavLink>
                                <NavLink to="/mentors" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg nav-link">Mentors</NavLink>
                                <NavLink to="/pricing" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg nav-link">Pricing</NavLink>
                                <NavLink to="/enterprise" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg nav-link">Enterprise</NavLink>
                                {!isAuthenticated && (
                                    <div className="pt-2 space-y-2">
                                        <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">Log in</Link>
                                        <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-3 py-2 bg-primary-600 text-white rounded-lg">Join for free</Link>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;

