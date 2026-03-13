import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Search, Bell, Check, Clock, Info, ChevronDown, User, Settings, LogOut, BookOpen, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '../contexts/AuthContext';

const DashboardLayout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [unreadCount, setUnreadCount] = useState(3);
    const notificationRef = useRef(null);
    const userMenuRef = useRef(null);

    const [notifications] = useState([
        { id: 1, title: 'New Course Available', description: 'Advanced UI Design has been added.', time: '2 mins ago', icon: Info, color: 'text-blue-600', bg: 'bg-blue-50', read: false },
        { id: 2, title: 'Assignment Completed', description: 'Your React assignment has been graded.', time: '1 hour ago', icon: Check, color: 'text-emerald-600', bg: 'bg-emerald-50', read: false },
        { id: 3, title: 'Live Session Starting', description: 'Next.js workshop starts in 30 minutes.', time: '3 hours ago', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', read: false },
    ]);

    const markAllRead = () => {
        setUnreadCount(0);
    };

    const toggleNotifications = () => {
        setShowNotifications(!showNotifications);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setShowUserMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleNavigate = (path) => {
        setShowUserMenu(false);
        navigate(path);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex">
            <Sidebar />
            <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
                <header className="h-16 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between">
                    <div className="flex-1 max-w-md hidden md:block">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search courses, lessons..."
                                className="w-full h-10 pl-10 pr-4 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500/20 transition-all outline-none"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 ml-auto">
                        <div className="relative" ref={notificationRef}>
                            <button
                                onClick={toggleNotifications}
                                className={`p-2 rounded-lg relative transition-all ${showNotifications ? 'bg-primary-50 text-primary-600' : 'text-slate-500 hover:bg-slate-50'}`}
                            >
                                <Bell size={20} />
                                {unreadCount > 0 && (
                                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                                )}
                            </button>

                            <AnimatePresence>
                                {showNotifications && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-3 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 origin-top-right"
                                    >
                                        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                                            <h3 className="font-bold text-slate-900">Notifications</h3>
                                            {unreadCount > 0 && (
                                                <button
                                                    onClick={markAllRead}
                                                    className="text-[10px] font-bold text-primary-600 hover:text-primary-700 uppercase tracking-widest"
                                                >
                                                    Mark all read
                                                </button>
                                            )}
                                        </div>
                                        <div className="max-h-[320px] overflow-y-auto">
                                            {notifications.map((notification) => (
                                                <div key={notification.id} className={`p-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-none ${!notification.read ? 'bg-primary-50/30' : ''}`}>
                                                    <div className="flex gap-4">
                                                        <div className={`w-10 h-10 rounded-xl ${notification.bg} flex items-center justify-center shrink-0`}>
                                                            <notification.icon className={notification.color} size={18} />
                                                        </div>
                                                        <div>
                                                            <p className={`text-sm leading-tight ${notification.read ? 'text-slate-600 font-medium' : 'text-slate-900 font-bold'}`}>{notification.title}</p>
                                                            <p className="text-xs text-slate-500 mt-1 leading-normal">{notification.description}</p>
                                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-2">{notification.time}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="p-3 bg-slate-50 text-center">
                                            <button className="text-xs font-bold text-slate-500 hover:text-primary-600 transition-colors">View All Notifications</button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="h-8 w-[1px] bg-slate-100 mx-1 sm:mx-2"></div>
                        <div className="relative" ref={userMenuRef}>
                            <button
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                className="flex items-center gap-2 sm:gap-3 cursor-pointer group hover:bg-slate-50 p-1 rounded-xl transition-all"
                            >
                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs ring-2 ring-white">
                                    {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'AJ'}
                                </div>
                                <div className="hidden sm:block text-left">
                                    <p className="text-sm font-bold text-slate-900 leading-none group-hover:text-primary-600 transition-colors">
                                        {user?.name || 'Arihant Jain'}
                                    </p>
                                    <p className="text-[11px] font-medium text-slate-500 mt-1 uppercase tracking-wider">
                                        {user?.role === 'instructor' ? 'Instructor' : 'Premium Student'}
                                    </p>
                                </div>
                                <ChevronDown size={16} className={`hidden sm:block text-slate-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {showUserMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 origin-top-right"
                                    >
                                        <div className="p-4 bg-gradient-to-r from-primary-600 to-indigo-600 text-white">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                                                    {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'AJ'}
                                                </div>
                                                <div>
                                                    <p className="font-bold">{user?.name || 'Arihant Jain'}</p>
                                                    <p className="text-sm text-white/80">{user?.email || 'user@example.com'}</p>
                                                </div>
                                            </div>
                                            <div className="mt-3 pt-3 border-t border-white/20 flex justify-between items-center">
                                                <span className="text-sm text-white/80">Plan</span>
                                                <span className="px-2 py-1 bg-white/20 rounded-full text-xs font-bold">Premium</span>
                                            </div>
                                        </div>
                                        
                                        <div className="p-4 border-b border-slate-100 grid grid-cols-3 gap-2 text-center">
                                            <div>
                                                <p className="text-lg font-bold text-slate-900">{user?.completed_count || 5}</p>
                                                <p className="text-xs text-slate-500">Completed</p>
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-slate-900">{user?.learning_hours || 18}</p>
                                                <p className="text-xs text-slate-500">Hours</p>
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-slate-900">{user?.certificates_count || 2}</p>
                                                <p className="text-xs text-slate-500">Certificates</p>
                                            </div>
                                        </div>

                                        <div className="p-2">
                                            <button onClick={() => handleNavigate('/my-courses')} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                <BookOpen size={18} />
                                                My Courses
                                            </button>
                                            <button onClick={() => handleNavigate('/profile')} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                <User size={18} />
                                                Profile
                                            </button>
                                            <button onClick={() => handleNavigate('/settings')} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                <Settings size={18} />
                                                Settings
                                            </button>
                                            <button onClick={() => handleNavigate('/certificates')} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                                                <Award size={18} />
                                                Certificates
                                            </button>
                                        </div>
                                        <div className="p-2 border-t border-slate-100">
                                            <button
                                                onClick={() => {
                                                    logout();
                                                    setShowUserMenu(false);
                                                }}
                                                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                                            >
                                                <LogOut size={18} />
                                                Sign Out
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </header>
                <main className="p-4 sm:p-8 max-w-7xl mx-auto w-full flex-1">{children}</main>
            </div>
        </div>
    );
};

export default DashboardLayout;

